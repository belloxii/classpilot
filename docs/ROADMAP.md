# ClassPilot AI — Implementation Roadmap

## Delivery principles
- Work in small phases with reviewable commits.
- Every feature must have real persistence and server-side authorization.
- No fake payment, AI, messaging or integration success states.
- Add tests and documentation with each module.
- Mark provider-dependent capabilities unavailable until genuinely verified.

## Phase 0 — Repository foundation
- [x] PRD, Next.js application scaffold, public landing page, environment and engineering docs.
- [x] CI workflow.

## Phase 1 — Identity and platform foundation
- [x] PostgreSQL/Prisma models, authentication, organization workspaces and role permissions.
- [x] Tenant-aware event CRUD and authenticated dashboard.
- [ ] Production email verification, password reset and distributed auth rate limiting.

## Phase 2 — AI creation and content
- [x] AI provider abstraction and server-side secrets.
- [x] Structured curriculum, lesson plan, slide outline, teaching notes, assignments and quiz generation.
- [x] Content Studio, editing workflow and version history.
- [ ] Secure reference uploads, durable background jobs, retry policy and token/cost accounting.

## Phase 3 — Design and website builder
- [x] Brand kits and media library.
- [x] Image generation integration (provider and Cloudinary credentials required).
- [x] Validated page schema and safe component renderer.
- [x] Website editor, preview, versioning and publishing.
- [x] Public event pages and SEO metadata.

## Phase 4 — Registration and payments
- [x] Public attendee registration and participant records.
- [x] Pricing tiers, coupons and capacity limits.
- [x] Paystack initialization, signed webhooks and server verification.
- [x] Idempotent payment ledger and payment confirmation (automated receipts/refunds remain follow-up work).

## Phase 5 — Communications and classroom
- [x] Transactional email, notification preferences, WhatsApp template adapter and explicit consent.
- [x] Message templates, delivery logs, session scheduling, meeting links and attendance.
- [ ] Provider delivery callbacks, durable campaign queue and conferencing OAuth.

## Phase 6 — Learning and assessment
- [x] Learning portal, lessons, progress, assignments, submissions, quizzes and grading.
- [x] Grounded AI Teaching Assistant with instructor controls.
- [ ] Assignment file uploads, richer grading rubrics, question banks and PostgreSQL-backed end-to-end tests.

## Phase 7 — Certificates, automation and analytics
- [ ] Certificate templates and verification.
- [ ] Durable automation workflows, analytics, reports and exports.

## Phase 8 — Billing and production hardening
- [ ] SaaS subscriptions, plans, quotas, platform administration and support.
- [ ] Security, accessibility, load testing, backups, monitoring, deployment and rollback verification.

## Pilot milestone
The December 6, 2026 AI Website Creation Masterclass is a pilot milestone, not a declaration that the full platform is complete. Only workflows that have passed end-to-end testing may be used as production features.
