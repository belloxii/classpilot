# ClassPilot AI — Phase Status

Last updated: 2027-01-01

## Completed and merged
- [x] Phase 0: product requirements, application scaffold, landing page and engineering documentation.
- [x] Phase 1: identity, sessions, organizations, role permissions, event APIs and dashboard foundation.
- [x] Phase 2: AI learning content studio, provider adapter, content versioning, tenant-scoped APIs and generation UI.
- [x] Phase 2 CI: final pull request commit passed GitHub Actions before merge (PR #2, commit 3153d9364d63dfbf7e12c93f4d4617926f20f6e2).

## Phase 3 implementation
- [x] Organization brand kits and media library.
- [x] Server-side image generation and durable media storage integration.
- [x] Validated page schema and safe renderer.
- [x] Website editor, preview, versioning and publishing.
- [x] Public event pages and SEO metadata.
- [x] Final CI verification on Phase 3 commit `d93af282c0a48dc220a43e01132161ac1ee8e826`: Prisma generation, 21 unit tests, TypeScript, ESLint and production build all passed on both push and pull-request workflows.
- [x] Phase 3 merged into `main` as `5cb329fc2012983dd1cb2e5772b0e5255596a36e` (PR #3).

## Phase 4 implementation
- [x] Ticket tiers, event capacity and coupon codes.
- [x] Public attendee registration and hosted Paystack checkout.
- [x] Paystack callback verification and signed webhook processing.
- [x] Idempotent payment records, attendee confirmation and sales dashboard.
- [x] Final CI on commit `3d09650c82fc7d6d039562c68ac97bc105538b4b`: Prisma generation, 30 unit tests, TypeScript, ESLint and production build passed on push and pull-request workflows.
- [x] Phase 4 merged into `main` as `3c67c790be07f3563ed27255ff9646121d3b4517` (PR #4).

## Provider configuration
- Phase 2 AI generation requires AI_API_KEY, AI_BASE_URL and AI_MODEL.
- Phase 3 image generation additionally requires AI_IMAGE_MODEL and Cloudinary credentials.
- Live provider acceptance tests require deployment secrets and are not represented by unit-test success.

## Production readiness gaps
- PostgreSQL-backed integration and end-to-end tests against a provisioned database.
- Email verification and password reset.
- Distributed authentication and AI/image rate limiting.
- Browser Origin/CSRF enforcement and session lifecycle hardening.
- Dependency audit remediation and operational backup/restore validation.
- Live payment-provider acceptance, email receipts/refunds, bot protection, automated reconciliation and PostgreSQL concurrency testing remain required before production use.
- Official WhatsApp Business integration and learning delivery are later phases.

## Phase 5 implementation — completed and merged
- [x] Organization-scoped notification preferences, in-app notification inbox and message delivery logs.
- [x] Resend email adapter with provider error handling.
- [x] Official WhatsApp Cloud API template adapter; registration captures explicit WhatsApp consent and sends require approved templates.
- [x] Message template management and organization-scoped campaign API.
- [x] Class session scheduling with event association, timezone, delivery mode and meeting/venue details.
- [x] Attendance management restricted to confirmed attendees of the same event and organization.
- [x] Authenticated one-hour session reminder endpoint for external schedulers.
- [x] Final CI on commit `8a91eb19913f68476710ae039c09fb11cf12cdf4`: Prisma Client generation, 36 unit tests, TypeScript, ESLint and production build passed on both push and pull-request workflows.
- [x] Phase 5 merged into `main` as `4e8f3e95d9367f5dc451caea392866ab22aa88f6` (PR #5).

## Phase 5 acceptance limitations
- Provider credentials and live Resend/WhatsApp sends were not available for CI; configure credentials and perform real provider acceptance tests before production use.
- WhatsApp templates must be approved in WhatsApp Manager; provider delivery/read status webhooks are not included.
- Session reminders require an external scheduler calling the authenticated endpoint; this is not a durable queue.
- Meeting links are entered by instructors; Zoom/Google Meet OAuth provisioning is not included.
- Attendance is manually recorded by workspace instructors/admins; learner self check-in is not enabled.


## Phase 6 implementation — completed and merged
- [x] Event learning modules and lessons with draft/published state, release scheduling and sequential access.
- [x] One-time email magic-link learner access for confirmed registrations; hashed access tokens and HttpOnly learner sessions.
- [x] Learner portal, lesson progress, assignment submissions and quiz attempts.
- [x] Server-side quiz scoring and instructor assignment grading with score validation.
- [x] Grounded AI Teaching Assistant using published lesson content, lesson references and per-event instructor control.
- [x] Tenant-scoped learning authoring and assessment APIs; migration and unit tests.
- [x] Final CI on commit `c9a5b0b48411a0228b2e9fc02b8e6fc2a0d57337`: Prisma Client generation, 43 unit tests, TypeScript, ESLint and production build passed on both push and pull-request workflows.
- [x] Phase 6 merged into `main` as `97d9713ec1d22e68f4ef3f85ebd7608ead4c327b` (PR #6).
- [ ] Live Resend learner-access email acceptance and PostgreSQL-backed end-to-end tests.

## Phase 6 acceptance limitations
- Learner sign-in requires Resend configuration; live email delivery is not verified in CI.
- Magic-link request and AI assistant endpoints need distributed rate limiting before public production exposure.
- Lessons are text-first; media playback and learner file uploads are follow-up work.
- Quiz attempts are scored server-side; randomized question banks and richer grading rubrics are not included.
- AI answers are grounded in published lessons but provider credentials, live model behavior and cost controls require deployment acceptance tests.


## Phase 7 implementation — Growth Projects & AI Strategy Foundation
- [x] Organization-scoped Growth Project model with one primary objective, optional secondary objectives, audience, offer, success metric, target and lifecycle status.
- [x] Prisma migration for Growth Projects and objective/status enums.
- [x] Tenant-authorized create/list/retrieve/update APIs and `manage_growth` permission.
- [x] Audit logging for project creation, updates and strategy generation.
- [x] Goal-driven workspace at `/dashboard/growth` with objective selection, supporting goals, audience/offer brief, target metric, target value and target date.
- [x] AI strategy generation and persistence with validated structured output, per-user daily generation limit and provider metadata.
- [x] Strategy sections for positioning, audience insight, value proposition, primary conversion, success metrics, channels, execution phases, assets, risks and assumptions.
- [x] Goal-specific guardrails, including honest distinction between WhatsApp invite-link clicks, opt-ins and verified joins.
- [ ] Apply the Prisma migration in the target database and run live AI provider acceptance tests.
- [ ] PostgreSQL-backed integration/E2E coverage, distributed rate limiting and production monitoring remain cross-cutting release requirements.

## Phase 8 implementation — Goal-specific Conversion Experiences
- [x] Public Growth Project landing pages at `/growth/[projectId]`, enabled only for active projects with public pages enabled.
- [x] Configurable primary conversion destination and optional WhatsApp group invite CTA.
- [x] Public lead capture with separate optional marketing consent; submissions create Growth Project-linked CRM leads.
- [x] Duplicate contact protection and UTM/referrer/landing-path attribution.
- [x] First-party page-view, CTA-click, WhatsApp-click and lead-submission events.
- [x] Organization-authorized conversion reporting endpoint.
- [ ] Apply the Phase 8 migrations and complete PostgreSQL integration/E2E, bot-protection and public-form acceptance.

## Phase 9 implementation — Campaign Studio
- [x] Organization- and Growth Project-scoped campaign model, statuses and migration.
- [x] Create/list campaign APIs with tenant authorization and audit logging.
- [x] AI campaign generation grounded in the Growth Project brief, objective, conversion destination and saved strategy.
- [x] Generate 3–8 text assets across supported channel types with suggested campaign day offsets.
- [x] Validate AI output and enforce a per-user daily generation limit.
- [x] Persist campaign assets with channel, format, title, copy, CTA, suggested date, version and review status.
- [x] Edit campaign asset content; edits create a new draft version and clear prior approval.
- [x] Internal draft/review/approved/archive workflow with approval actor/time and audit records.
- [x] Campaign Studio workspace linked from each Growth Project.
- [ ] Apply campaign migrations and verify Prisma generation, CI, PostgreSQL integration/E2E and live AI provider acceptance.
- [ ] Add image/graphic generation and brand-kit integration as a follow-on enhancement.
- [ ] Actual social publishing and scheduled delivery remain Phase 11; approval does not publish or send content.

## Phase 10 implementation — Lead Nurturing & Follow-up

- [x] Organization- and Growth Project-scoped nurture sequence, enrollment and follow-up task models.
- [x] Prisma migration for sequence definitions, enrollment progress and human tasks.
- [x] Sequence management API with draft/active/paused/archived lifecycle.
- [x] Consent-gated enrollment limited to leads belonging to the selected Growth Project, using separate email and WhatsApp opt-in records.
- [x] Public Growth Project lead capture records separate email and WhatsApp marketing opt-ins; WhatsApp consent requires a supplied phone number.
- [x] Channel consent, opt-out and lead status rechecked immediately before each send.
- [x] Email sequence steps using the existing Resend adapter and safe placeholder rendering.
- [x] WhatsApp sequence API support restricted to approved organization-owned marketing templates.
- [x] Authenticated scheduler endpoint at POST /api/jobs/nurture with persistent next-run timestamps and a guarded claim step.
- [x] Existing message log records provider acceptance and failed attempts; failures stop for manual review.
- [x] Pause/resume/opt-out controls for individual enrollments.
- [x] Human follow-up tasks with organization-member assignment, due dates, status changes and audit events.
- [x] Growth Project Lead Nurturing workspace at /dashboard/growth/[projectId]/nurture.
- [x] CRM lead filtering by Growth Project.
- [ ] Configure NURTURE_CRON_SECRET and an external scheduler in the deployment environment.
- [ ] Apply the migration and verify Prisma generation, type checks, lint, unit tests and production build in CI.
- [ ] Live Resend and approved WhatsApp template acceptance, PostgreSQL concurrency/E2E tests and monitoring.
- [ ] Event-triggered enrollment, payment recovery, signed public unsubscribe, suppression lists, quiet hours, frequency caps, retry/dead-letter workflow and provider delivery webhooks.

## Phase 11 implementation — Social Publishing & Scheduling

- [x] LinkedIn member OAuth 2.0 connection using the Share on LinkedIn scope.
- [x] X OAuth 2.0 Authorization Code with PKCE, refresh-token support and account profile lookup.
- [x] One-time, expiring, user- and organization-bound OAuth state records.
- [x] AES-256-GCM encryption for stored access/refresh tokens and X PKCE verifier.
- [x] Organization-scoped social account list and local disconnect controls.
- [x] Only approved matching-channel campaign assets can be scheduled.
- [x] Schedule posts with IANA timezone and canonical UTC timestamp; cancel and API-level reschedule support.
- [x] Durable scheduled-post model with idempotency key, provider ID, attempt count and audit records.
- [x] Authenticated scheduler worker with atomic queue claim, official X and LinkedIn text-post API adapters, explicit 429 retry and visible failure state.
- [x] Publishing workspace linked from Growth Projects and Campaign Studio.
- [ ] Configure SOCIAL_TOKEN_ENCRYPTION_KEY, SOCIAL_PUBLISH_CRON_SECRET and provider OAuth app credentials.
- [ ] Register /api/social/callback/linkedin and /api/social/callback/x in the developer consoles; complete required provider product approval/App Review.
- [ ] Configure an external scheduler for POST /api/jobs/social-publishing.
- [ ] Apply migration and verify Prisma generation, type checks, lint, tests and production build in CI.
- [ ] Live publishing acceptance with test LinkedIn and X accounts, OAuth refresh/reconnect, rate limits and operational monitoring.
- [ ] Image/video media workflow, Instagram, Facebook Pages, TikTok, Threads and LinkedIn Company Pages remain deferred.
- [ ] Stale PROCESSING-job reconciliation and provider webhook/analytics ingestion remain follow-on work.

## Phase 12 implementation — Growth Analytics & Reporting

- [x] Organization- and Growth Project-scoped analytics API with 7/30/90-day reporting windows.
- [x] Objective-aware scorecards for WhatsApp growth, sales, awareness, lead generation, training and community growth.
- [x] First-party funnel metrics for page views, CTA clicks, WhatsApp invite clicks and lead submissions.
- [x] CRM pipeline counts and source/UTM attribution summaries without exposing lead contact details.
- [x] Daily trend data for conversion events and captured leads.
- [x] Campaign asset review-state, scheduled-post status/provider, nurture enrollment and follow-up task reporting.
- [x] Explicit unavailable states for verified WhatsApp joins, project-attributed purchases/revenue, canonical event registrations/attendance, social reach and verified community membership.
- [x] Project analytics dashboard at `/dashboard/growth/[projectId]/analytics`, linked from the Growth Projects workspace.
- [x] Unit tests for objective-specific metric definitions and unavailable outcomes.
- [ ] Apply all outstanding Prisma migrations and complete PostgreSQL-backed integration/E2E and production data-reconciliation tests.
- [ ] Add project-to-checkout/payment and project-to-event associations before claiming attributed sales, revenue, attendance or learning completion.
- [ ] Add official provider analytics ingestion/webhooks before reporting social impressions, engagement or reach.

## Remaining implementation roadmap
- [x] Phase 8: Goal-specific conversion experiences, public capture and attribution (code implemented; production acceptance pending).
- [x] Phase 9: Campaign Studio, content generation and asset review (code implemented; production acceptance pending).
- [x] Phase 10 core: consent-aware nurture sequences, durable due-step processing and human follow-up tasks (provider and production acceptance pending).
- [x] Phase 11 core: LinkedIn member and X text publishing, OAuth account connections, approved-asset scheduling and authenticated worker (provider acceptance pending).
- [x] Phase 12 core: objective-aware analytics and reporting (production data acceptance pending).
- [x] Phase 13 core: evidence-based recommendations and human review workflow (production data acceptance pending).
- [ ] Cross-cutting production-readiness track: PostgreSQL integration/E2E, security/account lifecycle, provider acceptance, backups, monitoring and durable jobs.
- Detailed scope, dependencies, acceptance criteria and release gates: [Implementation Roadmap](IMPLEMENTATION-ROADMAP.md).

## Learner lead CRM — merged foundation
- [x] Organization-scoped lead records with normalized email, optional programme association, source, pipeline status, notes and explicit marketing-consent timestamps.
- [x] Tenant-authorized lead list/search/create/update APIs with duplicate-contact protection and audit logging.
- [x] Instructor-facing prospective learner dashboard with pipeline filtering, manual lead entry, consent visibility and status updates.
- [x] PR #7 merged into `main` as `40872513d87650338e22ba0fa08be08365592c64`; the feature-branch CI passed Prisma generation, unit tests, type checking, lint and production build.
- [ ] Public event-page lead capture form and campaign/QR source attribution.
- [x] Project-scoped nurture sequences, consent-gated enrollment, scheduled step runner and manual follow-up tasks implemented in Phase 10.
- [ ] Event-triggered journeys, public unsubscribe links, retries/dead-letter handling, suppression/frequency/quiet-hour policies and provider webhooks remain follow-on work.
- [ ] PostgreSQL-backed integration tests and full end-to-end verification.
- [ ] Main-branch CI after merge is queued; confirm its result before treating the merged commit as fully verified.


## Phase 13 implementation — Growth Intelligence & Agentic Optimisation

- [x] Evidence-based diagnostics using first-party conversion events, CRM pipeline, follow-up backlog, campaign assets and social publishing data.
- [x] Objective-aware recommendations for WhatsApp join verification and sales attribution gaps.
- [x] Human review workflow with open, accepted, dismissed and completed states.
- [x] Review actions protected by `manage_growth` and recorded in the organization audit log.
- [x] Growth Intelligence workspace at `/dashboard/growth/[projectId]/intelligence`.
- [x] No automatic publishing, outreach, campaign edits or spend; accepting a recommendation only records organizer intent.
- [x] Unit tests for recommendation thresholds and evidence limitations.
- [ ] Evaluate thresholds against real project cohorts and complete PostgreSQL-backed integration, tenant-isolation and browser E2E tests.
- [ ] Conversational agent, draft-plan/asset proposals and separately approved execution queue remain future enhancements.



## AIDA marketing framework — Campaign Studio enhancement
- [x] AI campaign generation now labels every asset as Attention, Interest, Desire or Action.
- [x] Generation is rejected unless all four stages are represented, preventing an incomplete funnel from being treated as a complete AIDA campaign.
- [x] Campaign Studio displays the AIDA stage on each asset and explains the full journey.
- [x] Added nullable `aidaStage` to campaign assets so existing historical assets remain valid and visibly unclassified.
- [x] Added migration `20270101133000_aida_campaign_stages` and unit tests for stage coverage.
- [ ] Apply the new migration in the target database and verify PostgreSQL-backed generation/editing flows.
- [ ] Validate stage quality with real campaigns; stage presence alone does not prove message quality or conversion effectiveness.
