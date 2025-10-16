import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table with RODO compliance fields
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  companyName: text("company_name"),
  phoneNumber: text("phone_number"),
  role: text("role").notNull().default("client"), // admin, client, employee
  emailVerified: boolean("email_verified").notNull().default(false),
  emailVerificationToken: text("email_verification_token"),
  emailVerificationExpires: timestamp("email_verification_expires"),
  passwordResetToken: text("password_reset_token"),
  passwordResetExpires: timestamp("password_reset_expires"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  lastLoginAt: timestamp("last_login_at"),
});

// Subscriptions table
export const subscriptions = pgTable("subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  plan: text("plan").notNull(), // basic, premium
  status: text("status").notNull().default("active"), // active, cancelled, expired
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
  cancelAtPeriodEnd: boolean("cancel_at_period_end").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// RODO Consents table
export const consents = pgTable("consents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  consentType: text("consent_type").notNull(), // privacy_policy, marketing, cookies, data_processing
  consentGiven: boolean("consent_given").notNull(),
  consentText: text("consent_text").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Documents table
export const documents = pgTable("documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  type: text("type").notNull(), // policy, procedure, registry, plan, testing, training, compliance
  templateType: text("template_type"), // dti_policy, test_protocol, test_report, operator_training_plan, compliance_documentation, etc.
  status: text("status").notNull().default("draft"), // draft, current, expired
  fileUrl: text("file_url"),
  fileSize: integer("file_size"),
  generatedData: text("generated_data"), // JSON with wizard answers
  templateData: text("template_data"), // JSON with template-specific data from wizard
  supportedStandards: text("supported_standards").array(), // Array of standard codes: CWA 18150:2024, ED-286, etc.
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Training Courses table
export const courses = pgTable("courses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  duration: text("duration").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  videoUrl: text("video_url"),
  content: text("content"), // JSON with course materials
  passingScore: integer("passing_score").notNull().default(70),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Course Enrollments table
export const enrollments = pgTable("enrollments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  courseId: varchar("course_id").notNull().references(() => courses.id),
  progress: integer("progress").notNull().default(0), // 0-100
  status: text("status").notNull().default("enrolled"), // enrolled, in_progress, completed, failed
  score: integer("score"),
  attempts: integer("attempts").notNull().default(0),
  lastAttemptAt: timestamp("last_attempt_at"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Certificates table
export const certificates = pgTable("certificates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  enrollmentId: varchar("enrollment_id").notNull().references(() => enrollments.id),
  userId: varchar("user_id").notNull().references(() => users.id),
  courseId: varchar("course_id").notNull().references(() => courses.id),
  certificateNumber: text("certificate_number").notNull().unique(),
  issueDate: timestamp("issue_date").notNull().defaultNow(),
  expiryDate: timestamp("expiry_date"),
  qrCode: text("qr_code"),
  pdfUrl: text("pdf_url"),
});

// Audit Logs table for RODO compliance
export const auditLogs = pgTable("audit_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  action: text("action").notNull(), // login, logout, consent_given, consent_withdrawn, data_access, data_export, data_delete
  entityType: text("entity_type"), // user, document, certificate, consent
  entityId: text("entity_id"),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  metadata: text("metadata"), // JSON with additional context
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// C-UAS Standards table
export const standards = pgTable("standards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: text("code").notNull().unique(), // CWA 18150:2024, ED-286, ASTM F3482, MIL-STD-810
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // testing, operational, certification, military
  organization: text("organization").notNull(), // CEN-CENELEC, EUROCAE, ASTM, DoD
  publicationDate: timestamp("publication_date"),
  fileUrl: text("file_url"),
  documentContent: text("document_content"), // JSON with parsed standard content
  applicableScenarios: text("applicable_scenarios").array(), // prison, airport, nuclear, etc.
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Standard Scenarios table (10 scenarios from CWA 18150)
export const standardScenarios = pgTable("standard_scenarios", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: text("code").notNull().unique(), // SC1, SC2, ... SC10
  name: text("name").notNull(), // Prison, Airport, Nuclear Plant, etc.
  category: text("category").notNull(), // critical_infrastructure, public_events, border_protection
  description: text("description").notNull(),
  threatLevel: text("threat_level").notNull(), // low, medium, high, critical
  operationalNeeds: text("operational_needs"), // JSON with operational requirements
  functionalRequirements: text("functional_requirements"), // JSON with functional requirements
  performanceRequirements: text("performance_requirements"), // JSON with performance metrics
  riskFactors: text("risk_factors"), // JSON with risk indicators
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Compliance Checklists table
export const complianceChecklists = pgTable("compliance_checklists", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  standardId: varchar("standard_id").notNull().references(() => standards.id),
  scenarioId: varchar("scenario_id").references(() => standardScenarios.id),
  title: text("title").notNull(),
  status: text("status").notNull().default("in_progress"), // not_started, in_progress, completed
  completionPercentage: integer("completion_percentage").notNull().default(0),
  assignedTo: text("assigned_to"),
  dueDate: timestamp("due_date"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Checklist Items table
export const checklistItems = pgTable("checklist_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  checklistId: varchar("checklist_id").notNull().references(() => complianceChecklists.id),
  requirementCode: text("requirement_code").notNull(),
  requirementText: text("requirement_text").notNull(),
  category: text("category").notNull(), // detection, tracking, identification, mitigation, operational
  priority: text("priority").notNull(), // mandatory, recommended, optional
  status: text("status").notNull().default("pending"), // pending, compliant, non_compliant, not_applicable
  evidence: text("evidence"), // URL or description of compliance evidence
  notes: text("notes"),
  verifiedBy: varchar("verified_by").references(() => users.id),
  verifiedAt: timestamp("verified_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Risk Assessments table (SORA methodology)
export const riskAssessments = pgTable("risk_assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  scenarioId: varchar("scenario_id").references(() => standardScenarios.id),
  title: text("title").notNull(),
  assessmentDate: timestamp("assessment_date").notNull().defaultNow(),
  intrinsicGroundRisk: text("intrinsic_ground_risk"), // 1-10 scale
  airRisk: text("air_risk"), // low, medium, high
  mitigationMeasures: text("mitigation_measures"), // JSON array of measures
  residualRisk: text("residual_risk"), // acceptable, tolerable, unacceptable
  kri: text("kri"), // JSON with Key Risk Indicators
  soraSteps: text("sora_steps"), // JSON with 10-step SORA methodology results
  status: text("status").notNull().default("draft"), // draft, approved, expired
  approvedBy: varchar("approved_by").references(() => users.id),
  approvedAt: timestamp("approved_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Staff Certifications table (ASTM and other certifications)
export const staffCertifications = pgTable("staff_certifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  certificationType: text("certification_type").notNull(), // ASTM_C_UAS_Operator, ASTM_DTI_Specialist, Custom
  certificationBody: text("certification_body").notNull(), // ASTM, EASA, National Authority
  certificateNumber: text("certificate_number").notNull(),
  issueDate: timestamp("issue_date").notNull(),
  expiryDate: timestamp("expiry_date").notNull(),
  competencies: text("competencies").array(), // DTI, Mitigation, Risk Assessment, etc.
  recertificationRequired: boolean("recertification_required").notNull().default(true),
  documentUrl: text("document_url"),
  status: text("status").notNull().default("active"), // active, expired, suspended, revoked
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  lastLoginAt: true,
  emailVerified: true,
  emailVerificationToken: true,
  emailVerificationExpires: true,
  passwordResetToken: true,
  passwordResetExpires: true,
});

export const insertSubscriptionSchema = createInsertSchema(subscriptions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertConsentSchema = createInsertSchema(consents).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertDocumentSchema = createInsertSchema(documents).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCourseSchema = createInsertSchema(courses).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertEnrollmentSchema = createInsertSchema(enrollments).omit({
  id: true,
  createdAt: true,
});

export const insertCertificateSchema = createInsertSchema(certificates).omit({
  id: true,
});

export const insertAuditLogSchema = createInsertSchema(auditLogs).omit({
  id: true,
  createdAt: true,
});

export const insertStandardSchema = createInsertSchema(standards).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertStandardScenarioSchema = createInsertSchema(standardScenarios).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertComplianceChecklistSchema = createInsertSchema(complianceChecklists).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertChecklistItemSchema = createInsertSchema(checklistItems).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertRiskAssessmentSchema = createInsertSchema(riskAssessments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertStaffCertificationSchema = createInsertSchema(staffCertifications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertSubscription = z.infer<typeof insertSubscriptionSchema>;
export type Subscription = typeof subscriptions.$inferSelect;
export type InsertConsent = z.infer<typeof insertConsentSchema>;
export type Consent = typeof consents.$inferSelect;
export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type Document = typeof documents.$inferSelect;
export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type Course = typeof courses.$inferSelect;
export type InsertEnrollment = z.infer<typeof insertEnrollmentSchema>;
export type Enrollment = typeof enrollments.$inferSelect;
export type InsertCertificate = z.infer<typeof insertCertificateSchema>;
export type Certificate = typeof certificates.$inferSelect;
export type InsertAuditLog = z.infer<typeof insertAuditLogSchema>;
export type AuditLog = typeof auditLogs.$inferSelect;
export type InsertStandard = z.infer<typeof insertStandardSchema>;
export type Standard = typeof standards.$inferSelect;
export type InsertStandardScenario = z.infer<typeof insertStandardScenarioSchema>;
export type StandardScenario = typeof standardScenarios.$inferSelect;
export type InsertComplianceChecklist = z.infer<typeof insertComplianceChecklistSchema>;
export type ComplianceChecklist = typeof complianceChecklists.$inferSelect;
export type InsertChecklistItem = z.infer<typeof insertChecklistItemSchema>;
export type ChecklistItem = typeof checklistItems.$inferSelect;
export type InsertRiskAssessment = z.infer<typeof insertRiskAssessmentSchema>;
export type RiskAssessment = typeof riskAssessments.$inferSelect;
export type InsertStaffCertification = z.infer<typeof insertStaffCertificationSchema>;
export type StaffCertification = typeof staffCertifications.$inferSelect;
