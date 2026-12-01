# ClassPilot AI — Implementation Roadmap

## Delivery principles
- Work in small phases with reviewable commits.
- Every feature must have real persistence and server-side authorization.
- No fake payment, AI, messaging or integration success states.
- Add tests and documentation with each module.
- Mark provider-dependent capabilities unavailable until genuinely verified.

## Phase 0 — Repository foundation
- [x] Add complete PRD.
- [x] Initialize Next.js, React and TypeScript application shell.
- [x] Add responsive public product landing page.
- [x] Add environment example and engineering documentation.
- [ ] Install dependencies and run lint, typecheck and production build in a real development environment.
- [ ] Add CI workflow and automated checks.

## Phase 1 — Identity and platform foundation
- [ ] Select and configure authentication provider.
- [ ] Configure PostgreSQL and Prisma migrations.
- [ ] Implement User, Organization and OrganizationMember models.
- [ ] Implement tenant-aware authorization and role permissions.
- [ ] Implement workspace creation and invitations.
- [ ] Implement authenticated dashboard shell.
- [ ] Implement event CRUD and lifecycle.
- [ ] Add unit, integration and tenant-isolation tests.

## Phase 2 — AI creation and content
- [ ] AI provider abstraction and secrets management.
- [ ] Masterclass/curriculum generation with structured schemas.
- [ ] Content Studio, editing and version history.
- [ ] Secure file uploads and reference resources.
- [ ] Background jobs, retry policy and AI usage accounting.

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
