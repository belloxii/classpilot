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


## Growth expansion — AI Masterclass & Training Growth Agent

This is a focused product expansion for masterclass instructors, trainers, coaches and learning organisations. It builds on existing event, AI, design, website, registration, participant and communications modules to help them attract prospective learners and convert registrations. Workshops, webinars and bootcamps are included as adjacent learning formats. It is not a roadmap for general-purpose event categories. This is planned work; it must not be represented as implemented until each workflow is shipped and accepted.

- [ ] **Growth A — Planning and campaign foundation:** training-aware AI Growth Agent workspace, prospective-learner personas, sourced audience research, masterclass positioning and offer strategy, measurable registration goals, task plans, dynamic countdown calendar, campaign drafts, brand-aware graphics/captions, approvals and audit history.
- [ ] **Growth B — Lead capture and CRM:** campaign links, QR codes, lead forms, waitlists, lead magnets, source attribution, tenant-scoped lead/contact records, pipeline stages, segmentation, activity history, consent, opt-out, suppression and transparent lead scoring.
- [ ] **Growth C — Intelligent social publishing:** OAuth account connections, official provider adapters, platform-specific previews, recommended posting windows, timezone-aware scheduling, durable publishing queue, provider status callbacks, bounded retries, cancellation/rescheduling and publishing history.
- [ ] **Growth D — Lead nurturing and acquisition:** consent-aware email and WhatsApp follow-up sequences, abandoned-registration recovery, partnership prospect research, outreach preparation, human handoff and conversion reporting.
- [ ] **Growth E — Optimization and agentic operations:** cross-campaign performance insights, recommendations, controlled campaign adjustments, advanced attribution and organization-level growth intelligence.

### Masterclass and training growth acceptance requirements
- Reuse existing event, brand, media, registration, participant, email and WhatsApp records; avoid duplicate sources of truth.
- Use official APIs and verify current provider capabilities before promising direct publishing or analytics.
- Distinguish draft, approved, queued, scheduled, published, failed and cancelled states.
- Require approval for external publishing, outreach, paid spend and material live-campaign changes.
- Enforce consent, opt-out, suppression, privacy, rate limits and tenant isolation.
- Use durable jobs, idempotency, bounded retries, audit logs and provider acceptance tests.
- Do not scrape private or access-controlled sources, harvest personal contact details or send unsolicited bulk messages.
- Treat projections and AI scores as estimates; explain assumptions and scoring factors.
