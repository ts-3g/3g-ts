# Secure2Me C-UAS Compliance Platform

## Project Overview
Platform for anti-drone (C-UAS) compliance management, personnel training, and certification for Secure2Me Sp. z o.o.

## Key Features
- Automated anti-drone documentation generation
- E-learning courses with certification (C-ADO)
- Stripe payment integration (subscriptions + per-user training)
- RODO/GDPR compliant user consent management
- Polish language UI for legal compliance pages

## Current Implementation Status

### Completed
- ✅ Database schema with users, subscriptions, consents, documents, courses, enrollments, certificates, audit logs
- ✅ **Extended database schema for C-UAS standards**: standards, standardScenarios, complianceChecklists, checklistItems, riskAssessments, staffCertifications
- ✅ Landing page with hero, features, pricing, trust indicators
- ✅ Admin dashboard with stats, compliance widget, document/course cards
- ✅ Registration form with RODO consent checkboxes, security hardening (session fixation fix, password validation)
- ✅ Privacy Policy (Polityka Prywatności) in Polish
- ✅ Cookie Policy (Polityka Cookies) in Polish
- ✅ Cookie consent banner with preferences management
- ✅ Dark/light theme toggle
- ✅ Authentication system with bcrypt, session management, RODO audit logging
- ✅ API routes for standards, scenarios, checklists, risk assessments, staff certifications

### In Progress
- C-UAS Standards library frontend (viewing CWA 18150:2024, EUROCAE, ASTM standards)
- Compliance checklists for 10 standard scenarios
- Document generation templates compliant with CWA 18150

### Pending
- Stripe integration for payments
- Email system (note: user dismissed Resend integration - will need to setup email manually or use alternative)
- Document generation (PDF/Word) with C-UAS compliance templates
- E-learning course player with CWA 18150 training modules
- Certificate generation with QR codes
- SORA risk calculator and KRI monitoring
- Admin panel for managing users/subscriptions
- Wizard for document generation based on organization data

## Tech Stack
- **Frontend**: React, TypeScript, Wouter, TanStack Query, Shadcn UI, Tailwind CSS
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL (Drizzle ORM)
- **Payment**: Stripe (to be integrated)
- **Email**: TBD (user dismissed Resend - needs alternative or manual setup)
- **Hosting**: Replit

## Architecture Notes
- Following fullstack_js guidelines: data model in shared/schema.ts, storage interface in server/storage.ts, routes in server/routes.ts
- Using PostgreSQL for persistence (compliance data, audit logs)
- RODO compliance: consent tracking, audit logs, data export capabilities
- Security: bcrypt for passwords, JWT for sessions, HTTPS/TLS 1.3

## Company Information
**Secure2Me Sp. z o.o.**
- Platform for critical infrastructure protection
- NIS2, ISO 27001:2022, ECSS certified
- Polish market focus (legal documents in Polish)

## C-UAS Standards Integration

### Implemented Standards
- **CWA 18150:2024** - DTI testing methodology for C-UAS systems (primary standard)
- **ED-286 / DO-389** - EUROCAE operational requirements for controlled airspace
- **ED-322 / DO-403** - UAS detection performance and interoperability
- **ASTM F3482** - Operator training and certification requirements
- **MIL-STD-810** - Environmental engineering considerations
- **MIL-STD-461** - Electromagnetic interference requirements

### 10 Standard Scenarios (from CWA 18150:2024)
1. **SC1: Więzienie** (Prison) - High threat, contraband delivery prevention
2. **SC2: Lotnisko** (Airport) - Critical threat, airspace protection
3. **SC3: Elektrownia nuklearna** (Nuclear Plant) - Critical threat, infrastructure protection
4. **SC4: Budynki rządowe** (Government Buildings) - High threat, VIP protection
5. **SC5: Stadion** (Stadium) - Medium threat, event security
6. **SC6: Koncert plenerowy** (Outdoor Concert) - Medium threat, public safety
7. **SC7: Wiec polityczny** (Political Rally) - High threat, VIP and crowd protection
8. **SC8: Szczyt międzynarodowy** (International Summit) - Critical threat, highest security
9. **SC9: Granica lądowa** (Land Border) - High threat, smuggling prevention
10. **SC10: Granica morska** (Maritime Border) - High threat, coastal security

### Database Structure for C-UAS
- **standards** - Standard documents with codes, descriptions, requirements
- **standardScenarios** - 10 scenarios with operational/functional/performance requirements
- **complianceChecklists** - User compliance tracking per standard/scenario
- **checklistItems** - Individual requirements with status (pending, compliant, non_compliant)
- **riskAssessments** - SORA methodology implementation with KRI tracking
- **staffCertifications** - ASTM and other certification management

## Important Notes
- Email integration dismissed by user - will need to be configured manually or alternative solution
- All legal compliance pages (privacy, cookies) in Polish for Secure2Me Sp. z o.o.
- RODO consent tracking is critical - all user actions logged in audit_logs table
- Stripe integration needed for both subscription plans and per-participant training fees
- **C-UAS Standards seed data**: Run POST /api/seed/standards (admin only) to populate database with standards and scenarios
- Security: Session regeneration implemented, server-side consent validation enforced, password minimum 8 characters
