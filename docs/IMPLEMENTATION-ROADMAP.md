# ClassPilot AI — Implementation Roadmap

**Status:** Phases 7–13 core workflows implemented in code; database, OAuth app review and live provider acceptance pending  
**Last updated:** 2027-01-01  
**Baseline:** Phases 0–6 and the learner lead CRM foundation are merged into `main`.  
**Delivery rule:** Implement and verify each phase before starting dependent work. Merge completed work directly into `main` unless a separate branch is explicitly requested. Do not deploy to production without approval.

## 1. Product delivery strategy

ClassPilot is a goal-driven growth platform. An organisation creates a Growth Project, chooses one primary objective and optional supporting objectives, defines the audience and success target, then receives a strategy tailored to that outcome. Existing events, websites, CRM, content, communications, registration, payment and learning capabilities become reusable tools inside those projects.

The remaining roadmap builds on this foundation:

1. Define Growth Projects and generate an editable, evidence-aware strategy.
2. Build objective-specific conversion experiences and public capture paths.
3. Plan campaigns and create approved marketing assets.
4. Publish and schedule content through supported official integrations.
5. Follow up with interested people using consent-aware communication.
6. Measure outcomes with verified data and recommend improvements.

The platform supports these outcomes; it must not guarantee leads, registrations, revenue or audience growth.

## 2. Current baseline

### Already implemented
- Multi-tenant identity, organisations, roles and permissions.
- Event and programme management foundations.
- AI learning-content generation and versioning.
- Brand kits, media library, image generation and public event pages.
- Registration, ticket tiers, capacity, coupons and Paystack payment workflows.
- Email and WhatsApp template adapters, notification logs and session reminders.
- Learning modules, learner portal, assignments, quizzes and grounded Teaching Assistant.
- Organization-scoped learner CRM foundation: manual lead creation, search/filter, pipeline status, notes, event association and consent fields.

### Important limitations in the baseline
- CRM leads are currently entered manually; public lead capture and campaign attribution are not yet complete.
- Lead records currently have a single optional event association; review whether a contact-to-many-events relationship is required before expanding capture.
- CRM list pagination and duplicate-contact merge workflows need attention as volume grows.
- Existing campaign/message foundations do not amount to a complete marketing campaign planner, durable nurture engine or social publishing system.
- Reminder endpoints depend on an external scheduler; they are not a durable general-purpose job queue.
- Live provider acceptance and PostgreSQL-backed integration/E2E testing remain outstanding.

## 3. Phase sequence at a glance

| Phase | Name | Primary deliverable | Depends on |
|---|---|---|---|
| 7 | Growth Projects & AI Strategy Foundation | Goal-driven projects, objective selection, targets and AI-generated strategy drafts | Existing organization, AI provider, CRM foundations |
| 8 | Goal-specific Conversion Experiences | Public project pages, lead capture, source attribution, WhatsApp and destination CTAs | Phase 7 projects; existing CRM/events/checkout |
| 9 | Campaign Studio | Goal-aware campaign planning, content generation and approved assets | Phases 7–8; existing AI/design services |
| 10 | Lead Nurturing & Follow-up | Consent-aware sequences, follow-up tasks and registration recovery | CRM, conversion attribution, email/WhatsApp adapters; durable jobs |
| 11 | Social Publishing & Scheduling | Connected channels, post previews, scheduling and provider-confirmed status | Phase 9 campaigns/assets; durable jobs |
| 12 | Growth Analytics & Reporting | Funnel, attribution and channel performance reporting | Phases 7–11 data |
| 13 | Growth Intelligence & Agentic Optimisation | Evidence-based recommendations and policy-bounded execution | Reliable analytics and audited integrations |

Phases 10 and 11 may be developed in parallel after their shared dependencies are ready. Phase 12 should not report metrics that have not been instrumented. Phase 13 comes last because it depends on trustworthy data and stable execution controls.

---

# Phase 7 — Growth Projects & AI Strategy Foundation

**Status:** Implemented in code; migration and live-provider acceptance remain deployment tasks.  
**Priority:** P0  
**Goal:** Make a measurable business or community outcome the organizing unit of ClassPilot.

### Product model

A Growth Project belongs to one organization and has:
- One primary objective and zero or more supporting objectives.
- A project name and optional description.
- A defined target audience and optional offer/value proposition.
- A primary success metric, optional numeric target and target date.
- A lifecycle status: draft, active, paused, completed or archived.
- A saved AI strategy draft with provider/model and generation timestamp metadata.

The first supported objectives are:
1. Grow a WhatsApp community.
2. Sell a product or service.
3. Create awareness.
4. Generate qualified leads.
5. Host a training or masterclass.
6. Build an engaged community.

The primary objective determines the main conversion outcome. Supporting objectives can inform the strategy but must not compete with the primary KPI.

### Implemented scope

1. Growth Project management
   - Organization-scoped persistent model and database migration.
   - Create, list, retrieve and update project status/details.
   - Primary and secondary objective validation.
   - Target audience, offer, metric, numeric target and target date.
   - Audit records for project creation, updates and strategy generation.
   - Permission-gated project management; assistants can view but cannot manage projects.

2. AI Growth Strategy
   - Generate a structured strategy using the configured server-side AI provider.
   - Save the strategy against the project for later review and regeneration.
   - Include positioning, audience insight, value proposition, primary conversion, measurable metrics, channel recommendations, execution phases, required assets, risks and assumptions.
   - Apply schema validation to model output and safe error handling.
   - Enforce a per-user daily generation limit.
   - Treat AI output as a draft: no automatic publishing, messaging, spend or external actions.

3. Goal-aware guardrails
   - Objective-specific success measures, such as verified purchases, qualified leads, confirmed registrations, qualified reach or active community members.
   - For WhatsApp growth, distinguish invite-link clicks, explicit opt-ins and verified joins.
   - Do not claim access to private group membership unless a supported integration verifies it.
   - Never guarantee reach, leads, sales, registrations or community growth.

4. Organizer experience
   - Growth workspace at `/dashboard/growth`.
   - Objective selection, supporting goals, audience and offer brief, target metric, target value and target date.
   - Project list, status updates, AI strategy generation and strategy review.

### Acceptance criteria

- An authorized organization member can create and manage a Growth Project.
- Project records and all reads/writes are scoped to the active organization.
- Exactly one primary objective is required; it cannot also appear as a secondary objective.
- Assistants without `manage_growth` cannot create, update or generate strategies.
- AI output is validated before persistence and failures do not overwrite an existing valid strategy.
- Strategy generation is auditable and subject to a daily per-user limit.
- No external action is executed by strategy generation.
- WhatsApp metrics and all other objective-specific metrics are described honestly.
- Prisma migration, generated client, unit/integration tests, type checks, lint and production build pass before release.

### Known acceptance limitations

- The database migration must be applied in the target environment before the workspace can use the new model.
- Live AI strategy generation requires valid AI provider credentials and provider acceptance testing.
- PostgreSQL-backed integration/E2E coverage, distributed rate limiting and operational monitoring remain part of the cross-cutting production-readiness track.
- Existing leads, events, campaigns and content are not yet linked to Growth Projects; their association is implemented in the next goal-specific workflow phases.

---

# Phase 8 — Goal-specific Conversion Experiences

**Status:** Implemented in code; apply migrations and complete database/security acceptance before production.  
**Priority:** P0  
**Goal:** Give every Growth Project a public conversion path tailored to its primary outcome while reusing canonical CRM, event and payment records.

### Implemented scope

1. Public Growth Project pages
   - Public route at `/growth/[projectId]`, available only for active projects with public pages enabled.
   - Project headline and value proposition sourced from the project brief.
   - Optional primary destination URL for an existing event registration page, approved checkout or product page.
   - Optional WhatsApp group invite link as a separate community CTA.
   - Responsive public landing experience with clear organization attribution.

2. Public lead capture
   - Name, email and optional phone/WhatsApp capture.
   - Explicit, optional marketing consent; consent timestamp is stored only when selected.
   - Leads are attached to the Growth Project and existing organization CRM.
   - Duplicate email submissions are handled without creating duplicate CRM contacts.
   - No marketing message is sent by the public form.

3. Source attribution and conversion events
   - Capture UTM source, medium, campaign and content, referrer and landing path.
   - Record public page views, primary CTA clicks, WhatsApp clicks and lead submissions.
   - Organization-scoped conversion reporting API for authorized Growth Project managers.
   - Attribution fields are stored on newly created lead records; duplicate contact records are not overwritten.

4. Goal-specific conversion destinations
   - WhatsApp community projects can expose a direct invite CTA and lead capture.
   - Training/masterclass projects can link to existing ClassPilot event registration pages; registration, payment and attendee records remain canonical.
   - Product/service projects can link to an existing checkout or product page; ClassPilot does not claim payment confirmation for an external destination.
   - Lead-generation and awareness projects use the public project page and CRM capture path.

5. Governance and boundaries
   - Only active projects with public pages enabled are publicly visible.
   - Public form submissions are tenant-scoped through the project lookup.
   - Marketing consent is separate from submitting an enquiry.
   - No automated WhatsApp message, email, publishing or external action is triggered.
   - WhatsApp invite-link clicks are measured; verified group membership is not inferred.

### Acceptance criteria

- A visitor can open an active project's public page without signing in.
- A visitor can submit contact details and the lead appears in the correct organization's CRM and Growth Project.
- Duplicate email submissions do not create duplicate lead records.
- UTM parameters and landing metadata are preserved for new leads and conversion events.
- CTA and WhatsApp clicks are distinguished from verified registrations, purchases or group joins.
- Conversion reporting is restricted to authorized members of the owning organization.
- Public pages respect project status and public-page visibility settings.
- Database migrations, Prisma generation, type checks, lint, tests and production build pass.
- Rate limiting, bot protection and PostgreSQL integration/E2E tests are completed before production exposure.

### Known limitations

- Public forms currently capture leads but do not send confirmation or nurture messages; Phase 10 owns follow-up.
- Public page analytics are first-party event counts, not unique reach or social-platform impressions.
- Rate limiting and bot protection remain cross-cutting production requirements.
- A destination URL is a link-out; external checkout success is not treated as a verified ClassPilot payment.
- WhatsApp group membership cannot be confirmed from invite-link click data alone.
- Event registration and payment remain in existing event routes and tables; this phase does not introduce a second checkout implementation.

### Dependencies

Phase 7 Growth Projects, existing CRM, event pages, registration and payment models, organization permissions and audit foundations.

---

# Phase 9 — Campaign Studio

**Status:** Implemented in code; database migration and live AI acceptance remain deployment tasks.  
**Priority:** P1  
**Goal:** Turn a Growth Project strategy into an editable campaign and goal-aware marketing assets that an organizer can review and approve.

### Implemented scope

1. Campaign management
   - Create and list campaigns under an organization-owned Growth Project.
   - Store campaign objective, optional start/end dates and lifecycle status.
   - Keep campaigns tenant-scoped and project-scoped.

2. AI campaign generation
   - Generate a structured campaign summary and 3–8 draft assets using the configured AI provider.
   - Select channels from WhatsApp, email, Instagram, Facebook, LinkedIn, X, TikTok, website and offline.
   - Tailor messages to the project's primary objective, audience, offer, conversion destination and saved strategy.
   - Include a suggested day offset for each asset, persisted as a proposed schedule date.
   - Use placeholders for missing prices, dates and details; do not invent claims, testimonials, statistics, scarcity or guarantees.
   - Enforce a per-user daily generation limit and record provider/model metadata in the campaign strategy and audit log.

3. Asset editing and approval
   - Persist assets as organization-owned records with channel, format, title, content, CTA, suggested date, status and version.
   - Edit titles, copy and CTAs.
   - Saving changed content creates a new draft version and clears prior approval.
   - Move assets through draft, in-review, approved and archived states.
   - Record approval actor/time and audit changes.
   - Approval is an internal review decision only; it does not publish or send content.

4. Organizer experience
   - Campaign Studio available from each Growth Project.
   - Create campaigns, generate assets, review copy and approve assets.
   - Responsive asset cards and editing dialog.

### Acceptance criteria

- An authorized organization member can create and list campaigns only within their own Growth Project.
- AI assets are validated before persistence and failures do not create partial campaign assets.
- Campaign content is tailored to the primary objective and configured destination.
- All generated content starts as a draft and requires human review.
- Editing approved content resets it to draft and increments its version.
- Approval is auditable and does not imply external publication.
- Tenant isolation, provider failure handling, AI usage limits and all workflow states are tested.
- Prisma migration, generated client, type checks, lint, tests and production build pass.

### Known limitations

- Campaign asset generation currently produces text content only. Image/graphic generation and brand-kit application are not included in this phase's implementation.
- Suggested dates are saved as planning metadata; no scheduler or outbound publishing job is created.
- Campaign approval is internal only. Phase 11 owns provider integrations and actual social publishing.
- No campaign spend, social reach or engagement metrics are inferred.
- PostgreSQL integration/E2E tests, distributed rate limiting and live AI provider acceptance remain production requirements.

### Dependencies

Phases 7–8, existing AI provider, organization permissions, Growth Project strategy and audit foundations.

---

# Phase 11 — Social Publishing & Scheduling

**Status:** Core text-only publishing for LinkedIn member profiles and X accounts implemented; OAuth app configuration, migration, scheduler and live provider acceptance pending.  
**Priority:** P1  
**Goal:** Publish approved campaign content to supported social channels through official APIs, with explicit scheduling and provider-confirmed status.

### Provider feasibility and current scope

- **LinkedIn member profiles:** supported through OAuth 2.0 and the official Posts API using the `w_member_social` permission. The app must have the Share on LinkedIn product enabled. Company Page publishing is not enabled in this release; it requires additional Community Management API access, organization permissions and qualifying Page roles.
- **X accounts:** supported through OAuth 2.0 Authorization Code with PKCE, `tweet.write`, `users.read`, `tweet.read` and `offline.access`, then the official X API v2 create-post endpoint. X API usage is subject to the developer plan and applicable usage charges.
- **Facebook Pages and Instagram:** deferred. The current campaign asset model is text-only. Instagram publishing requires supported media hosted publicly and professional account/API eligibility; Facebook Page publishing requires Page access tokens and Meta permissions/App Review for external customers. Do not expose these as connected/publishable providers until those prerequisites and media workflows are implemented.
- **TikTok:** deferred pending its separate Content Posting API eligibility and media-upload workflow.
- No browser automation, scraping, password collection or unofficial session access is used.

### Implemented scope

1. Account connections
   - Organization-scoped LinkedIn and X account connections using OAuth.
   - OAuth state is random, one-time, hashed in storage, expires after ten minutes and is bound to the initiating user, organization and Growth Project.
   - X uses PKCE with a server-stored encrypted verifier.
   - Access and refresh tokens are encrypted at rest with AES-256-GCM using a dedicated 32-byte key.
   - Account identity, granted scopes, token expiry and connection health are stored; disconnect clears local credentials.
   - Reconnect an expired or revoked account through the same OAuth flow.

2. Approved post composition and scheduling
   - Publishing workspace at `/dashboard/growth/[projectId]/publishing`.
   - Select only approved LinkedIn or X text assets and a connected account for the matching channel.
   - Schedule using browser IANA timezone and canonical UTC timestamp.
   - Validate schedule window (2 minutes to 90 days), channel match and provider text length.
   - Schedule records retain the exact content snapshot, asset/campaign/account references and an idempotency key.
   - Cancel scheduled posts; the API also supports rescheduling queued or failed posts.

3. Durable publishing worker
   - Authenticated scheduler endpoint: `POST /api/jobs/social-publishing`, protected by `SOCIAL_PUBLISH_CRON_SECRET`.
   - Atomic conditional claim changes a due post from SCHEDULED to PROCESSING before provider calls.
   - X posts use `POST /2/tweets`; LinkedIn posts use `POST /rest/posts`.
   - Successful status is written only after the provider returns a successful response and a provider post identifier when available.
   - X refresh tokens are used when access tokens expire; providers without a usable refresh token require reconnection.
   - Explicit rate-limit responses (429) receive bounded retry scheduling. Other failures become FAILED for review; no blind retry is performed after an ambiguous provider response.
   - Provider IDs, attempt counts, failures and lifecycle transitions are persisted and audited.

4. Tenant safety
   - OAuth, accounts, campaign assets and scheduled posts are organization-scoped.
   - Only assets in APPROVED state can be scheduled.
   - A provider account must belong to the same organization and match the asset channel.
   - OAuth tokens never reach browser responses.

### Acceptance criteria

- LinkedIn and X accounts connect using OAuth with least-privilege scopes and can be disconnected.
- Only approved matching-channel assets enter the queue.
- Scheduled timestamps retain the selected timezone and execute against UTC.
- A due post is conditionally claimed before a provider request.
- Published state is set only after provider confirmation.
- Provider errors and rate limits are visible; retry behavior is bounded.
- Encryption key, provider credentials and scheduler secret are server-side only.
- Prisma generation, migration validation, type checks, lint, tests and production build pass.
- Live tests are performed only with test accounts and explicit operator approval.

### Environment configuration

- `SOCIAL_TOKEN_ENCRYPTION_KEY`: base64-encoded 32-byte key (generate with `openssl rand -base64 32`).
- `SOCIAL_PUBLISH_CRON_SECRET`: long random scheduler secret.
- `LINKEDIN_CLIENT_ID`, `LINKEDIN_CLIENT_SECRET`, optional `LINKEDIN_API_VERSION`.
- `X_CLIENT_ID`, optional `X_CLIENT_SECRET`.
- Register callback URLs `/api/social/callback/linkedin` and `/api/social/callback/x` on the respective developer applications.
- Configure an external cron service to call `POST /api/jobs/social-publishing` with `Authorization: Bearer <SOCIAL_PUBLISH_CRON_SECRET>`.

### Known limitations and release gates

- Current publishing is text-only. No image/video upload, Instagram, Facebook Pages, TikTok, Threads, LinkedIn Company Pages, analytics ingestion or provider webhook reconciliation.
- LinkedIn Company Page posting requires Community Management API approval and appropriate Page roles; this release only requests member posting scope.
- LinkedIn token refresh depends on the app's granted refresh-token capability. If no refresh token is returned, users must reconnect after expiry.
- Disconnect clears ClassPilot's local credentials. Users should also revoke the app from the provider's connected-app settings if they want to invalidate provider-side authorization immediately.
- The worker does not automatically reclaim stale PROCESSING jobs. This avoids blind duplicate publication after a worker crash between provider acceptance and local persistence; operators must inspect and reconcile such jobs manually.
- Only explicit 429 responses are automatically retried. Other provider failures require human review.
- App review/verification, account eligibility, X usage pricing, production secrets, scheduler setup, database concurrency tests and live provider acceptance remain release requirements.

### Dependencies

Phase 9 campaign assets and approval workflow, organization permissions, provider developer apps, encryption key management and an external scheduler.

---

# Phase 10 — Lead Nurturing & Follow-up

**Status:** Core sequence and human follow-up workflows implemented; production acceptance remains open.  
**Priority:** P1  
**Goal:** Help organizers follow up with interested people through relevant, consent-aware communication and reliable human tasks.

### Implemented scope

1. Follow-up task management
   - Create tasks against leads belonging to the selected Growth Project.
   - Assign tasks to organization members, set due dates, and track open/completed/cancelled states.
   - Reopen completed tasks and audit task creation/status changes.
   - Keep tasks internal; creating or completing a task never contacts the lead.

2. Consent-aware nurture sequences
   - Create project-scoped sequences with ordered, delayed email or WhatsApp steps.
   - Email steps support safe text placeholders for first name, full name, email, project name and conversion destinations.
   - WhatsApp steps must reference an organization-owned, approved marketing template.
   - Sequences support draft, active, paused and archived states.
   - Enroll only leads associated with the Growth Project that have the channel-specific recorded opt-in required by every step in the sequence.
   - Public capture distinguishes email marketing consent from separate WhatsApp marketing consent; WhatsApp opt-in is offered only when a phone number is supplied.
   - Recheck channel consent, opt-out and lead suppression immediately before each send.
   - Stop an enrollment when consent is withdrawn; organizers can pause, resume or opt a contact out.

3. Durable scheduled processing
   - Persist enrollment progress and next-run timestamps in PostgreSQL.
   - Process due steps through an authenticated scheduler endpoint at POST /api/jobs/nurture using NURTURE_CRON_SECRET.
   - Claim due enrollments atomically before attempting delivery to reduce concurrent duplicate sends.
   - Record outbound email/WhatsApp attempts in the existing message log, including provider IDs and failures.
   - Failed sends stop the enrollment for organizer review; they are not silently retried.

4. Organizer experience
   - Lead Nurturing workspace at /dashboard/growth/[projectId]/nurture.
   - Create and activate email sequences, enroll eligible leads, inspect enrollment status and pause/opt out contacts.
   - Create, assign and complete human follow-up tasks.
   - CRM lead list can be filtered to a Growth Project.

### Acceptance criteria

- Every sequence and task is scoped to the owning organization and Growth Project.
- Leads without recorded consent cannot be enrolled in marketing sequences.
- Consent and opt-out are rechecked before every send.
- WhatsApp steps require an approved marketing template from the same organization.
- Enrollment progress and message attempts are persisted and auditable.
- The scheduler endpoint rejects requests without the configured secret.
- No send is reported as delivered; the message log records provider acceptance as SENT.
- A paused or archived sequence does not process due enrollments.
- Prisma generation, migration validation, type checks, lint, tests and production build pass.

### Known limitations and release gates

- This is the first durable nurture runner, not a complete workflow automation platform. Event-triggered entry (registration started/confirmed, event approaching, attendance, completion), payment recovery and conditional branching are not implemented.
- Failed deliveries are marked FAILED and require manual review/re-enrollment; exponential retries, dead-letter tooling and provider webhook delivery/read updates are not implemented.
- The current sequence editor creates email steps. WhatsApp steps are supported by the API only and require a separate WhatsApp marketing opt-in plus an approved WhatsApp marketing template; provider messaging-window and template-variable mapping need further work.
- A public signed unsubscribe link, organization suppression list, frequency caps and quiet hours are not yet implemented. Organizers can stop a contact from the authenticated workspace, and consent is checked again before sends.
- Scheduler operation requires an external cron service to call the endpoint. Configure the secret and schedule the endpoint in the deployment environment; do not expose the secret to the browser.
- PostgreSQL integration/E2E tests, provider acceptance, distributed worker locking, rate limiting, delivery webhooks and operational monitoring remain production requirements.

### Dependencies

CRM consent and Growth Project attribution (Phases 7–8), campaign model (Phase 9), existing Resend/WhatsApp adapters and an external scheduler.

---

# Phase 12 — Growth Analytics & Reporting

**Priority:** P1  
**Goal:** Show organizers what is working across the visitor-to-learner journey using verified data.

### Scope

1. Funnel analytics
   - Public page views where reliably instrumented.
   - Form submissions and leads.
   - Registration starts and completions.
   - Verified payments and refunds.
   - Attendance, learning progress and completion.

2. Attribution and segmentation
   - Break down leads and conversions by source, medium, campaign, content and event.
   - Document first-touch, last-touch or other attribution rules.
   - Handle unknown/direct traffic honestly.
   - Prevent double counting across repeated events and duplicate submissions.

3. Campaign/channel reporting
   - Publishing outcomes and available channel engagement metrics.
   - Email/WhatsApp send, delivery and engagement metrics where provider APIs expose them.
   - Conversion rates with explicit denominators and date windows.
   - Compare campaign performance over time.

4. Reporting experience
   - Event and organization-level dashboards.
   - Date filters, source filters and downloadable reports.
   - Explain missing data and provider limitations.
   - AI-generated summaries must link conclusions to measured data.

### Acceptance criteria
- Every displayed metric has a documented definition, source and time window.
- Payments use verified payment records, not browser redirects.
- Unknown or unavailable metrics are not displayed as zero.
- Attribution rules are consistent and documented.
- Funnel totals reconcile with underlying event, lead, registration and payment records.
- Tenant isolation and aggregation correctness are tested.
- ROI and cost-per-lead are shown only when verified spend and revenue inputs exist.

### Dependencies
Reliable instrumentation from Phases 7–10, registration/payment/attendance records, provider metrics and analytics data model.

---

# Phase 13 — Growth Intelligence & Agentic Optimisation

**Status:** Evidence-based recommendation engine and human review workflow implemented in code; production acceptance pending.  
**Priority:** P2  
**Goal:** Turn first-party project activity into transparent, prioritised recommendations while keeping consequential decisions under human control.

### Implemented scope

1. **Evidence-based diagnostics**
   - Evaluate first-party conversion events, CRM pipeline status, follow-up task backlog, approved campaign assets and social publishing states over a 30-day window.
   - Detect low primary-CTA activity, low lead submissions relative to CTA clicks, low CRM qualification, open follow-up backlog, failed social posts and approved assets without distribution.
   - Add objective-specific guidance for WhatsApp join verification and sales attribution gaps.
   - Every recommendation stores the numeric evidence used to produce it and explains its limitations. Thresholds are directional diagnostics, not industry benchmarks or causal claims.

2. **Human review workflow**
   - Support open, accepted, dismissed and completed states.
   - Authorized project managers can accept, dismiss or mark accepted recommendations completed.
   - Review actions are recorded in the organization audit log and are scoped to the owning project.
   - Recommendations are recomputed from the latest first-party records when the workspace is refreshed.

3. **Organizer experience**
   - Growth Intelligence workspace at `/dashboard/growth/[projectId]/intelligence`.
   - Shows priority, explanation, source evidence and a practical suggested next step.
   - Links to analytics, campaign studio, nurturing and publishing workspaces.

4. **Safety boundaries**
   - The engine is deterministic and evidence-based in this release; it does not call an LLM or claim causal certainty.
   - Accepting a recommendation records the organizer's decision only; it does not automatically edit campaigns, send messages, publish content or spend money.
   - No autonomous action execution or organization-wide automatic policy is enabled.
   - Existing role authorization and organization/project scoping apply to reads and reviews.

### Acceptance criteria

- Every recommendation is based on stored first-party records and contains the values that triggered it.
- A recommendation distinguishes observed facts from hypotheses and explains data limitations.
- Recommendations and review updates are organization- and project-scoped.
- Only members with `manage_growth` can generate, view or review recommendations.
- Recommendation status changes are auditable.
- No external action occurs when a recommendation is generated, accepted, dismissed or completed.
- Tests cover diagnostic thresholds, objective-specific limitations and invalid status changes.
- Prisma generation, tests, TypeScript, lint and production build pass.

### Known limitations and release gates

- Rules are initial heuristics and need evaluation against real project data before tuning. They are not AI-generated market research or causal attribution.
- The initial recommendation engine uses a fixed 30-day window; comparative cohort analysis and configurable windows are future work.
- Review status is stored as audit history, not a dedicated recommendation table; current recommendations are recalculated from live records.
- No conversational growth agent, draft-asset generation from a recommendation, autonomous execution, organization policy editor or action approval queue is included in this release.
- Recommendation status is a human workflow marker, not a guarantee that suggested work was executed or successful.
- Existing data gaps remain: no verified WhatsApp joins, project-attributed payment/revenue, canonical project attendance, social impressions or verified community retention.
- PostgreSQL-backed integration/E2E testing, security evaluation and production data reconciliation remain release requirements.

### Dependencies

Phases 7–12, organization authorization, first-party conversion events, CRM pipeline, campaign assets, nurture tasks and social publishing status.


---

## 4. Cross-cutting production-readiness track

These items are not deferred until the end. Each release must satisfy the controls relevant to the feature being shipped.

### R0 — Data and test foundation
- Provision a PostgreSQL test environment and run migrations in CI.
- Add repository/service integration tests and browser-level E2E tests for critical flows.
- Test tenant isolation, role permissions, concurrent updates and database constraints.
- Add migration safety checks and a documented rollback/recovery procedure.

### R1 — Security and account lifecycle
- Complete email verification and password reset.
- Review session expiry, rotation, revocation and logout behavior.
- Enforce browser Origin/CSRF protections for cookie-authenticated mutations.
- Apply distributed rate limits to authentication, AI, public forms and messaging endpoints.
- Review upload validation, access control, secrets handling and dependency vulnerabilities.
- Implement account export/deletion and retention workflows where required.

### R2 — Provider and payment acceptance
- Run live acceptance tests for Paystack, Resend, WhatsApp and AI/image providers using controlled test accounts.
- Verify webhook signatures, idempotency, retry behavior and reconciliation.
- Validate refund and receipt workflows.
- Confirm WhatsApp template approval and opt-out behavior.
- Document provider limits, operational ownership and failure handling.

### R3 — Operations and reliability
- Add structured logs, correlation IDs, error monitoring and actionable alerts.
- Validate database/media backups and perform a restore exercise.
- Add durable queue monitoring, retry and dead-letter operations before scheduled publishing/nurturing.
- Establish usage quotas, AI cost visibility and provider spend controls.
- Document incident response and support procedures.

### Release gate
A phase is not production-ready solely because TypeScript, lint, unit tests and a build pass. The release checklist must include relevant database integration tests, authorization/tenant-isolation tests, provider acceptance tests, operational checks and documented known limitations.

---

## 5. Shared technical decisions

1. **Preserve the modular monolith.** Do not introduce microservices without demonstrated scaling or ownership need.
2. **Reuse canonical records.** Events, registrations, payments, leads, media and messages must not be duplicated by growth features.
3. **Tenant-scope everything.** Apply organization scoping to queries, writes, files, jobs, caches, metrics and webhooks.
4. **Use durable jobs for external work.** Publishing, nurture, scheduled messages and analytics ingestion need persistent state, idempotency, bounded retries and dead-letter handling.
5. **Treat consent as enforceable state.** Check it at scheduling and immediately before sending.
6. **Require human approval for consequential actions.** AI may prepare and recommend; it must not silently publish, message, spend or alter live campaigns.
7. **Use official provider APIs.** Verify current capabilities before selecting or promising an integration.
8. **Instrument before analysing.** Never invent metrics or infer missing provider data as zero.
9. **Version AI outputs.** Preserve approved content and make regeneration reversible.
10. **Keep costs visible.** Track AI usage and provider costs by organization where available.

## 6. Definition of done for every phase

A phase is complete only when:
- Scope and acceptance criteria are implemented in the real application.
- UI actions connect to working APIs and persistent data.
- Authorization and tenant isolation are verified.
- Loading, empty, validation, success and failure states are handled.
- Unit and relevant integration/E2E tests pass.
- Prisma migrations and generated client are consistent.
- Lint, type checks and production build pass.
- Documentation and phase status are updated.
- CI on the merged `main` commit is checked and reported.
- Known limitations are recorded.
- No production deployment occurs without explicit approval.

## 7. Recommended next implementation milestone

Proceed with **Phase 8: Goal-specific conversion experiences**. Define how a Growth Project connects to existing events, public pages, forms, checkout and CRM records. Implement the conversion path for each objective without duplicating canonical contacts, registrations or payments. Public lead capture, QR/source attribution and WhatsApp community funnels belong in this phase as reusable capabilities selected by the project's primary objective.

This milestone creates the foundation for campaign attribution, nurturing and analytics without prematurely building social publishing or autonomous AI actions.


## AIDA campaign framework enhancement

Campaign Studio now requires generated campaigns to cover Attention, Interest, Desire and Action, tags each asset with its stage, and displays the stage in the UI. Incomplete stage coverage is rejected. Historical assets remain unclassified rather than being assigned an invented stage. AIDA stage coverage is not a conversion guarantee.
