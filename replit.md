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
- ✅ Landing page with hero, features, pricing, trust indicators
- ✅ Admin dashboard with stats, compliance widget, document/course cards
- ✅ Registration form with RODO consent checkboxes
- ✅ Privacy Policy (Polityka Prywatności) in Polish
- ✅ Cookie Policy (Polityka Cookies) in Polish
- ✅ Cookie consent banner with preferences management
- ✅ Dark/light theme toggle

### In Progress
- Backend API routes for authentication and data management
- Stripe integration for payments
- Email system (note: user dismissed Resend integration - will need to setup email manually or use alternative)

### Pending
- Document generation (PDF/Word)
- E-learning course player
- Certificate generation with QR codes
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

## Important Notes
- Email integration dismissed by user - will need to be configured manually or alternative solution
- All legal compliance pages (privacy, cookies) in Polish for Secure2Me Sp. z o.o.
- RODO consent tracking is critical - all user actions logged in audit_logs table
- Stripe integration needed for both subscription plans and per-participant training fees
