import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcrypt";
import { z } from "zod";
import { insertUserSchema } from "@shared/schema";

// Extend Express Session
declare module "express-session" {
  interface SessionData {
    userId?: string;
  }
}

// Registration schema with consents - server-side validation
const registerSchema = insertUserSchema.extend({
  confirmPassword: z.string(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  privacyConsent: z.boolean().refine(val => val === true, {
    message: "Privacy policy consent is required"
  }),
  dataProcessingConsent: z.boolean().refine(val => val === true, {
    message: "Data processing consent is required"
  }),
  cookiesConsent: z.boolean().refine(val => val === true, {
    message: "Cookies policy consent is required"
  }),
  marketingConsent: z.boolean().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords must match",
  path: ["confirmPassword"],
});

// Login schema
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Registration endpoint
  app.post("/api/auth/register", async (req: Request, res: Response) => {
    try {
      const validatedData = registerSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ error: "Email already registered" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(validatedData.password, 10);

      // Create user
      const user = await storage.createUser({
        email: validatedData.email,
        password: hashedPassword,
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        companyName: validatedData.companyName,
        phoneNumber: validatedData.phoneNumber,
        role: "client",
      });

      // Record consents
      const ipAddress = req.ip || req.socket.remoteAddress;
      const userAgent = req.get("user-agent");

      await Promise.all([
        storage.createConsent({
          userId: user.id,
          consentType: "privacy_policy",
          consentGiven: validatedData.privacyConsent,
          consentText: "Akceptacja polityki prywatności",
          ipAddress,
          userAgent,
        }),
        storage.createConsent({
          userId: user.id,
          consentType: "data_processing",
          consentGiven: validatedData.dataProcessingConsent,
          consentText: "Zgoda na przetwarzanie danych osobowych",
          ipAddress,
          userAgent,
        }),
        storage.createConsent({
          userId: user.id,
          consentType: "cookies",
          consentGiven: validatedData.cookiesConsent,
          consentText: "Akceptacja polityki cookies",
          ipAddress,
          userAgent,
        }),
      ]);

      // Marketing consent (optional)
      if (validatedData.marketingConsent !== undefined) {
        await storage.createConsent({
          userId: user.id,
          consentType: "marketing",
          consentGiven: validatedData.marketingConsent,
          consentText: "Zgoda na komunikację marketingową",
          ipAddress,
          userAgent,
        });
      }

      // Audit log
      await storage.createAuditLog({
        userId: user.id,
        action: "register",
        entityType: "user",
        entityId: user.id,
        ipAddress,
        userAgent,
        metadata: JSON.stringify({ email: user.email }),
      });

      // Regenerate session to prevent session fixation
      await new Promise<void>((resolve, reject) => {
        req.session.regenerate((err: any) => {
          if (err) reject(err);
          else resolve();
        });
      });

      // Set session after regeneration
      req.session.userId = user.id;

      // Return user (without password)
      const { password: _, ...userWithoutPassword } = user;
      res.status(201).json({ user: userWithoutPassword });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Registration error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Login endpoint
  app.post("/api/auth/login", async (req: Request, res: Response) => {
    try {
      const { email, password } = loginSchema.parse(req.body);

      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Update last login
      await storage.updateUser(user.id, { lastLoginAt: new Date() });

      // Audit log
      const ipAddress = req.ip || req.socket.remoteAddress;
      const userAgent = req.get("user-agent");
      await storage.createAuditLog({
        userId: user.id,
        action: "login",
        entityType: "user",
        entityId: user.id,
        ipAddress,
        userAgent,
      });

      // Regenerate session to prevent session fixation
      await new Promise<void>((resolve, reject) => {
        req.session.regenerate((err: any) => {
          if (err) reject(err);
          else resolve();
        });
      });

      // Set session after regeneration
      req.session.userId = user.id;

      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Login error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Logout endpoint
  app.post("/api/auth/logout", async (req: Request, res: Response) => {
    const userId = req.session.userId;
    
    if (userId) {
      // Audit log
      const ipAddress = req.ip || req.socket.remoteAddress;
      const userAgent = req.get("user-agent");
      await storage.createAuditLog({
        userId,
        action: "logout",
        entityType: "user",
        entityId: userId,
        ipAddress,
        userAgent,
      });
    }

    req.session.destroy((err: any) => {
      if (err) {
        return res.status(500).json({ error: "Failed to logout" });
      }
      res.clearCookie("connect.sid");
      res.json({ message: "Logged out successfully" });
    });
  });

  // Get current user
  app.get("/api/auth/me", async (req: Request, res: Response) => {
    const userId = req.session.userId;
    
    if (!userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const user = await storage.getUser(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const { password: _, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
  });

  // Get user consents
  app.get("/api/consents", async (req: Request, res: Response) => {
    const userId = req.session.userId;
    
    if (!userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const consents = await storage.getUserConsents(userId);
    res.json({ consents });
  });

  // Update consent
  app.patch("/api/consents/:id", async (req: Request, res: Response) => {
    const userId = req.session.userId;
    
    if (!userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const { id } = req.params;
    const { consentGiven } = req.body;

    const consent = await storage.updateConsent(id, consentGiven);
    if (!consent) {
      return res.status(404).json({ error: "Consent not found" });
    }

    // Audit log
    const ipAddress = req.ip || req.socket.remoteAddress;
    const userAgent = req.get("user-agent");
    await storage.createAuditLog({
      userId,
      action: consentGiven ? "consent_given" : "consent_withdrawn",
      entityType: "consent",
      entityId: id,
      ipAddress,
      userAgent,
      metadata: JSON.stringify({ consentType: consent.consentType }),
    });

    res.json({ consent });
  });

  // Get user documents
  app.get("/api/documents", async (req: Request, res: Response) => {
    const userId = req.session.userId;
    
    if (!userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const documents = await storage.getUserDocuments(userId);
    res.json({ documents });
  });

  // Get all courses
  app.get("/api/courses", async (req: Request, res: Response) => {
    const courses = await storage.getAllCourses();
    res.json({ courses });
  });

  // Get user enrollments
  app.get("/api/enrollments", async (req: Request, res: Response) => {
    const userId = req.session.userId;
    
    if (!userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const enrollments = await storage.getUserEnrollments(userId);
    res.json({ enrollments });
  });

  // Get user certificates
  app.get("/api/certificates", async (req: Request, res: Response) => {
    const userId = req.session.userId;
    
    if (!userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const certificates = await storage.getUserCertificates(userId);
    res.json({ certificates });
  });

  // Get user subscription
  app.get("/api/subscription", async (req: Request, res: Response) => {
    const userId = req.session.userId;
    
    if (!userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const subscription = await storage.getUserSubscription(userId);
    res.json({ subscription });
  });

  const httpServer = createServer(app);
  return httpServer;
}
