# ClassPilot AI — Implementation Roadmap

## Delivery principles
- Work in small phases with reviewable commits.
- Every feature must have real persistence and server-side authorization.
- No fake payment, AI, messaging or integration success states.
- Add tests and documentation with each module.
- Mark provider-dependent capabilities unavailable until genuinely verified.

## Phase 0 — Repository foundation
- [x] Product requirements, app scaffold, responsive landing page and engineering documentation.

## Phase 1 — Identity and platform foundation
- [x] PostgreSQL and Prisma schema with initial migration.
- [x] Account registration, login, logout and database-backed sessions.
- [x] Organizations, memberships, role-based authorization and tenant-scoped event CRUD.
- [x] Authenticated dashboard and unit tests.

## Phase 2 — AI creation and content
- [x] Server-only AI provider abstraction and environment configuration.
- [x] Structured masterclass curriculum generation.
- [x] Lesson plans, slide outlines, teaching notes, assignments and quiz plans.
- [x] AI Studio interface and project history.
- [x] Versioned content persistence and tenant authorization.
- [x] Request/output validation, daily usage guard and tests.
- [ ] Live AI provider configuration and end-to-end provider acceptance test.
- [ ] Document export and secure reference-resource uploads.
- [ ] Durable background jobs and token/cost accounting.

## Phase 3 — Design and website builder
- [ ] Brand kits and media library.
- [ ] Image generation integration.
- [ ] Validated page schema and safe component renderer.
- [ ] Website editor, preview, versioning and publishing.
- [ ] Public event pages and SEO.

## Phase 4 — Registration and payments
- [ ] Registration form builder and participant records.
- [ ] Pricing tiers, coupons and capacity limits.
- [ ] Paystack initialization, signed webhooks and server verification.
- [ ] Idempotent payment ledger and reconciliation.
- [ ] Access grants and receipts.

## Phase 5 — Communications and classroom
- [ ] Transactional email and notification preferences.
- [ ] Official WhatsApp Business integration, subject to provider approval.
- [ ] Consent, templates and message audit logs.
- [ ] Session scheduling and timezone handling.
- [ ] Zoom/Google Meet links and attendance.

## Phase 6 — Learning and assessment
- [ ] Learning portal, lessons and progress.
- [ ] Assignments and submissions.
- [ ] Quizzes and grading.
- [ ] Grounded AI Teaching Assistant with instructor controls.

## Phase 7 — Certificates, automation and analytics
- [ ] Certificate templates and verification.
- [ ] Durable automation workflows.
- [ ] Event and organization analytics.
- [ ] Reports and exports.

## Phase 8 — Billing and production hardening
- [ ] SaaS subscriptions, plans and quotas.
- [ ] Platform administration and support.
- [ ] Security, accessibility and load testing.
- [ ] Backup and restore validation.
- [ ] Monitoring, deployment and rollback verification.

## Pilot milestone
The planned December 6, 2026 AI Website Creation Masterclass is a pilot milestone, not a declaration that the full platform is complete. Only workflows that have passed end-to-end testing may be used as production features.
