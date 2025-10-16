import { db } from "./db";
import { 
  users, 
  consents, 
  subscriptions,
  documents,
  courses,
  enrollments,
  certificates,
  auditLogs,
  standards,
  standardScenarios,
  complianceChecklists,
  checklistItems,
  riskAssessments,
  staffCertifications,
  type User, 
  type InsertUser,
  type Consent,
  type InsertConsent,
  type Subscription,
  type InsertSubscription,
  type Document,
  type InsertDocument,
  type Course,
  type Enrollment,
  type InsertEnrollment,
  type Certificate,
  type InsertCertificate,
  type AuditLog,
  type InsertAuditLog,
  type Standard,
  type InsertStandard,
  type StandardScenario,
  type InsertStandardScenario,
  type ComplianceChecklist,
  type InsertComplianceChecklist,
  type ChecklistItem,
  type InsertChecklistItem,
  type RiskAssessment,
  type InsertRiskAssessment,
  type StaffCertification,
  type InsertStaffCertification
} from "@shared/schema";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<User>): Promise<User | undefined>;
  
  // Consent methods
  createConsent(consent: InsertConsent): Promise<Consent>;
  getUserConsents(userId: string): Promise<Consent[]>;
  updateConsent(id: string, consentGiven: boolean): Promise<Consent | undefined>;
  
  // Subscription methods
  createSubscription(subscription: InsertSubscription): Promise<Subscription>;
  getUserSubscription(userId: string): Promise<Subscription | undefined>;
  updateSubscription(id: string, data: Partial<Subscription>): Promise<Subscription | undefined>;
  
  // Document methods
  createDocument(document: InsertDocument): Promise<Document>;
  getUserDocuments(userId: string): Promise<Document[]>;
  getDocument(id: string): Promise<Document | undefined>;
  
  // Course methods
  getAllCourses(): Promise<Course[]>;
  getCourse(id: string): Promise<Course | undefined>;
  
  // Enrollment methods
  createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment>;
  getUserEnrollments(userId: string): Promise<Enrollment[]>;
  getEnrollment(id: string): Promise<Enrollment | undefined>;
  updateEnrollment(id: string, data: Partial<Enrollment>): Promise<Enrollment | undefined>;
  
  // Certificate methods
  createCertificate(certificate: InsertCertificate): Promise<Certificate>;
  getUserCertificates(userId: string): Promise<Certificate[]>;
  
  // Audit log methods
  createAuditLog(log: InsertAuditLog): Promise<AuditLog>;
  getUserAuditLogs(userId: string): Promise<AuditLog[]>;
  
  // Standards methods
  getAllStandards(): Promise<Standard[]>;
  getStandard(id: string): Promise<Standard | undefined>;
  getStandardByCode(code: string): Promise<Standard | undefined>;
  
  // Standard Scenarios methods
  getAllScenarios(): Promise<StandardScenario[]>;
  getScenario(id: string): Promise<StandardScenario | undefined>;
  getScenarioByCode(code: string): Promise<StandardScenario | undefined>;
  
  // Compliance Checklists methods
  createChecklist(checklist: InsertComplianceChecklist): Promise<ComplianceChecklist>;
  getUserChecklists(userId: string): Promise<ComplianceChecklist[]>;
  getChecklist(id: string): Promise<ComplianceChecklist | undefined>;
  updateChecklist(id: string, data: Partial<ComplianceChecklist>): Promise<ComplianceChecklist | undefined>;
  
  // Checklist Items methods
  createChecklistItem(item: InsertChecklistItem): Promise<ChecklistItem>;
  getChecklistItems(checklistId: string): Promise<ChecklistItem[]>;
  updateChecklistItem(id: string, data: Partial<ChecklistItem>): Promise<ChecklistItem | undefined>;
  
  // Risk Assessments methods
  createRiskAssessment(assessment: InsertRiskAssessment): Promise<RiskAssessment>;
  getUserRiskAssessments(userId: string): Promise<RiskAssessment[]>;
  getRiskAssessment(id: string): Promise<RiskAssessment | undefined>;
  updateRiskAssessment(id: string, data: Partial<RiskAssessment>): Promise<RiskAssessment | undefined>;
  
  // Staff Certifications methods
  createStaffCertification(cert: InsertStaffCertification): Promise<StaffCertification>;
  getUserCertifications(userId: string): Promise<StaffCertification[]>;
  getStaffCertification(id: string): Promise<StaffCertification | undefined>;
  updateStaffCertification(id: string, data: Partial<StaffCertification>): Promise<StaffCertification | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  // Consent methods
  async createConsent(insertConsent: InsertConsent): Promise<Consent> {
    const [consent] = await db.insert(consents).values(insertConsent).returning();
    return consent;
  }

  async getUserConsents(userId: string): Promise<Consent[]> {
    return await db
      .select()
      .from(consents)
      .where(eq(consents.userId, userId))
      .orderBy(desc(consents.createdAt));
  }

  async updateConsent(id: string, consentGiven: boolean): Promise<Consent | undefined> {
    const [consent] = await db
      .update(consents)
      .set({ consentGiven, updatedAt: new Date() })
      .where(eq(consents.id, id))
      .returning();
    return consent;
  }

  // Subscription methods
  async createSubscription(insertSubscription: InsertSubscription): Promise<Subscription> {
    const [subscription] = await db.insert(subscriptions).values(insertSubscription).returning();
    return subscription;
  }

  async getUserSubscription(userId: string): Promise<Subscription | undefined> {
    const [subscription] = await db
      .select()
      .from(subscriptions)
      .where(and(
        eq(subscriptions.userId, userId),
        eq(subscriptions.status, "active")
      ))
      .orderBy(desc(subscriptions.createdAt));
    return subscription;
  }

  async updateSubscription(id: string, data: Partial<Subscription>): Promise<Subscription | undefined> {
    const [subscription] = await db
      .update(subscriptions)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(subscriptions.id, id))
      .returning();
    return subscription;
  }

  // Document methods
  async createDocument(insertDocument: InsertDocument): Promise<Document> {
    const [document] = await db.insert(documents).values(insertDocument).returning();
    return document;
  }

  async getUserDocuments(userId: string): Promise<Document[]> {
    return await db
      .select()
      .from(documents)
      .where(eq(documents.userId, userId))
      .orderBy(desc(documents.updatedAt));
  }

  async getDocument(id: string): Promise<Document | undefined> {
    const [document] = await db.select().from(documents).where(eq(documents.id, id));
    return document;
  }

  // Course methods
  async getAllCourses(): Promise<Course[]> {
    return await db.select().from(courses).orderBy(desc(courses.createdAt));
  }

  async getCourse(id: string): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    return course;
  }

  // Enrollment methods
  async createEnrollment(insertEnrollment: InsertEnrollment): Promise<Enrollment> {
    const [enrollment] = await db.insert(enrollments).values(insertEnrollment).returning();
    return enrollment;
  }

  async getUserEnrollments(userId: string): Promise<Enrollment[]> {
    return await db
      .select()
      .from(enrollments)
      .where(eq(enrollments.userId, userId))
      .orderBy(desc(enrollments.createdAt));
  }

  async getEnrollment(id: string): Promise<Enrollment | undefined> {
    const [enrollment] = await db.select().from(enrollments).where(eq(enrollments.id, id));
    return enrollment;
  }

  async updateEnrollment(id: string, data: Partial<Enrollment>): Promise<Enrollment | undefined> {
    const [enrollment] = await db
      .update(enrollments)
      .set(data)
      .where(eq(enrollments.id, id))
      .returning();
    return enrollment;
  }

  // Certificate methods
  async createCertificate(insertCertificate: InsertCertificate): Promise<Certificate> {
    const [certificate] = await db.insert(certificates).values(insertCertificate).returning();
    return certificate;
  }

  async getUserCertificates(userId: string): Promise<Certificate[]> {
    return await db
      .select()
      .from(certificates)
      .where(eq(certificates.userId, userId))
      .orderBy(desc(certificates.issueDate));
  }

  // Audit log methods
  async createAuditLog(insertLog: InsertAuditLog): Promise<AuditLog> {
    const [log] = await db.insert(auditLogs).values(insertLog).returning();
    return log;
  }

  async getUserAuditLogs(userId: string): Promise<AuditLog[]> {
    return await db
      .select()
      .from(auditLogs)
      .where(eq(auditLogs.userId, userId))
      .orderBy(desc(auditLogs.createdAt));
  }

  // Standards methods
  async getAllStandards(): Promise<Standard[]> {
    return await db.select().from(standards).orderBy(standards.code);
  }

  async getStandard(id: string): Promise<Standard | undefined> {
    const [standard] = await db.select().from(standards).where(eq(standards.id, id));
    return standard;
  }

  async getStandardByCode(code: string): Promise<Standard | undefined> {
    const [standard] = await db.select().from(standards).where(eq(standards.code, code));
    return standard;
  }

  // Standard Scenarios methods
  async getAllScenarios(): Promise<StandardScenario[]> {
    return await db.select().from(standardScenarios).orderBy(standardScenarios.code);
  }

  async getScenario(id: string): Promise<StandardScenario | undefined> {
    const [scenario] = await db.select().from(standardScenarios).where(eq(standardScenarios.id, id));
    return scenario;
  }

  async getScenarioByCode(code: string): Promise<StandardScenario | undefined> {
    const [scenario] = await db.select().from(standardScenarios).where(eq(standardScenarios.code, code));
    return scenario;
  }

  // Compliance Checklists methods
  async createChecklist(insertChecklist: InsertComplianceChecklist): Promise<ComplianceChecklist> {
    const [checklist] = await db.insert(complianceChecklists).values(insertChecklist).returning();
    return checklist;
  }

  async getUserChecklists(userId: string): Promise<ComplianceChecklist[]> {
    return await db
      .select()
      .from(complianceChecklists)
      .where(eq(complianceChecklists.userId, userId))
      .orderBy(desc(complianceChecklists.updatedAt));
  }

  async getChecklist(id: string): Promise<ComplianceChecklist | undefined> {
    const [checklist] = await db.select().from(complianceChecklists).where(eq(complianceChecklists.id, id));
    return checklist;
  }

  async updateChecklist(id: string, data: Partial<ComplianceChecklist>): Promise<ComplianceChecklist | undefined> {
    const [checklist] = await db
      .update(complianceChecklists)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(complianceChecklists.id, id))
      .returning();
    return checklist;
  }

  // Checklist Items methods
  async createChecklistItem(insertItem: InsertChecklistItem): Promise<ChecklistItem> {
    const [item] = await db.insert(checklistItems).values(insertItem).returning();
    return item;
  }

  async getChecklistItems(checklistId: string): Promise<ChecklistItem[]> {
    return await db
      .select()
      .from(checklistItems)
      .where(eq(checklistItems.checklistId, checklistId))
      .orderBy(checklistItems.requirementCode);
  }

  async updateChecklistItem(id: string, data: Partial<ChecklistItem>): Promise<ChecklistItem | undefined> {
    const [item] = await db
      .update(checklistItems)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(checklistItems.id, id))
      .returning();
    return item;
  }

  // Risk Assessments methods
  async createRiskAssessment(insertAssessment: InsertRiskAssessment): Promise<RiskAssessment> {
    const [assessment] = await db.insert(riskAssessments).values(insertAssessment).returning();
    return assessment;
  }

  async getUserRiskAssessments(userId: string): Promise<RiskAssessment[]> {
    return await db
      .select()
      .from(riskAssessments)
      .where(eq(riskAssessments.userId, userId))
      .orderBy(desc(riskAssessments.assessmentDate));
  }

  async getRiskAssessment(id: string): Promise<RiskAssessment | undefined> {
    const [assessment] = await db.select().from(riskAssessments).where(eq(riskAssessments.id, id));
    return assessment;
  }

  async updateRiskAssessment(id: string, data: Partial<RiskAssessment>): Promise<RiskAssessment | undefined> {
    const [assessment] = await db
      .update(riskAssessments)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(riskAssessments.id, id))
      .returning();
    return assessment;
  }

  // Staff Certifications methods
  async createStaffCertification(insertCert: InsertStaffCertification): Promise<StaffCertification> {
    const [cert] = await db.insert(staffCertifications).values(insertCert).returning();
    return cert;
  }

  async getUserCertifications(userId: string): Promise<StaffCertification[]> {
    return await db
      .select()
      .from(staffCertifications)
      .where(eq(staffCertifications.userId, userId))
      .orderBy(desc(staffCertifications.issueDate));
  }

  async getStaffCertification(id: string): Promise<StaffCertification | undefined> {
    const [cert] = await db.select().from(staffCertifications).where(eq(staffCertifications.id, id));
    return cert;
  }

  async updateStaffCertification(id: string, data: Partial<StaffCertification>): Promise<StaffCertification | undefined> {
    const [cert] = await db
      .update(staffCertifications)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(staffCertifications.id, id))
      .returning();
    return cert;
  }
}

export const storage = new DatabaseStorage();
