# ClassPilot AI — Product Requirements Document

**Version:** 1.0  
**Status:** Implementation baseline  
**Product:** ClassPilot AI  
**Tagline:** Plan. Create. Teach. Grow.  
**Product type:** Multi-tenant AI-powered SaaS  
**Initial pilot:** AI Website Creation Masterclass  
**Initial market:** Nigeria, with international expansion  
**Primary experience:** Responsive web application

---

## 1. Executive summary

ClassPilot AI is an AI-powered masterclass and training platform for planning, creating, promoting, monetizing, delivering and evaluating masterclasses, workshops, webinars, bootcamps, courses, coaching programmes and organizational learning programmes.

It combines AI-assisted curriculum and content creation, graphic design, event landing-page generation, registration, payments, participant management, WhatsApp communication, online classrooms, learning management, assessments, certificates, automation and analytics.

The core promise is simple: an instructor describes what they want to teach, and ClassPilot AI helps turn that idea into a complete, editable and manageable learning event. The instructor remains in control of content approval, publishing, payments, participant access and communications.

ClassPilot AI must be a dependable working product—not a static dashboard or a collection of disconnected mockups. Every advertised action must be implemented, validated, observable and tested.

## 2. Vision, mission and positioning

**Vision:** Make professional learning experiences easy to create, deliver and grow for anyone with knowledge worth sharing.

**Mission:** Give instructors and organizations an intelligent operations team for educational events in one platform.

**Positioning:** An AI-powered masterclass and training growth platform that helps people and organizations use valuable learning experiences to build awareness, demonstrate expertise, attract prospective customers, generate leads and grow communities. ClassPilot is the planning partner, content studio, marketing and lead-generation agent, registration system and learning operations workspace that simplifies the process.

**Growth philosophy:** Sharing useful knowledge through trainings, workshops and masterclasses is a powerful way to earn attention and trust. A well-designed learning experience gives an audience practical value before asking for a purchase, creates a natural point of connection, and can turn interested participants into customers, advocates and an ongoing community. ClassPilot makes this approach easier to plan, launch, manage and improve. It supports this strategy; it does not guarantee leads, sales or audience growth.

**Tagline:** Plan. Create. Teach. Grow.

## 3. Problem statement

People and organizations often have valuable knowledge but lack a simple, repeatable way to turn it into learning experiences that attract an audience, build trust and create relationships with prospective customers or community members. Organizing a high-quality masterclass or training programme also requires several disconnected tools and substantial manual work. Instructors struggle with topic selection, curriculum design, lesson preparation, promotional design, website creation, registrations, payment reconciliation, participant communication, class scheduling, attendance, assessments, certificates and post-event reporting.

ClassPilot AI simplifies both sides of the challenge: it helps organizers package and share valuable knowledge, then brings the planning, promotion, lead capture, registration, delivery and follow-up workflows together in one platform. It automates repetitive work while preserving instructor approval and control.

## 4. Goals and measurable outcomes

### Product goals
1. Turn an idea into a structured event and curriculum.
2. Generate editable lessons, exercises, quizzes and teaching resources.
3. Create professional promotional designs and event websites.
4. Simplify registration, payments and participant access.
5. Support both WhatsApp-first and integrated online classroom delivery.
6. Manage learning progress, attendance, assignments and certificates.
7. Automate routine communication and event administration.
8. Support individuals and multi-instructor organizations.
9. Provide reliable analytics, billing, administration and support.

### Success metrics
Measure time to publish an event, AI task success and acceptance rates, landing-page conversion, verified payment rate, notification delivery, attendance, completion, assignment submission, participant satisfaction, instructor retention, revenue per event, support incidents and core-service availability. Baseline and target values must be established from pilot data rather than invented.

## 5. Target users and personas

- **Independent instructor:** Creates and sells personal masterclasses; needs AI content, marketing, registration, payments and delivery tools.
- **Trainer or coach:** Runs multiple programmes; needs reusable curricula, participant management, assessments and analytics.
- **Organization owner:** Manages instructors and multiple events; needs team permissions, branding, consolidated billing and reporting.
- **Event administrator:** Coordinates registrations, communications and event operations under delegated permissions.
- **Instructor/facilitator:** Publishes lessons, runs sessions, answers questions and assesses participants.
- **Learner/participant:** Registers, pays where applicable, accesses learning materials, attends sessions, submits work and receives certificates.
- **Platform administrator:** Manages tenants, plans, integrations, support, platform configuration and system health.

A person may have different roles in different organizations. Authorization must be scoped to the active organization and resource.

## 6. Product scope and modules

### 6.1 Identity, authentication and profiles
- Email/password and supported OAuth sign-in.
- Email verification, password reset, secure sessions and logout.
- Optional multi-factor authentication.
- User profile, biography, avatar, contact details, professional title and social links.
- Notification preferences, account export and deletion workflows.
- Secure authorization on every server-side operation.

### 6.2 Organizations and team management
- Personal workspace and organization workspaces.
- Organization profile, logo, brand kit and contact details.
- Team invitations, acceptance, role assignment, suspension and removal.
- Roles: owner, administrator, event manager, instructor, assistant instructor, finance manager and participant, with granular permissions.
- Organization-level events, resources, analytics and billing.
- Strict tenant isolation across database queries, files, jobs, caches and integrations.

### 6.3 Dashboard
Show events by status, upcoming sessions, registrations, participants, verified revenue, outstanding payments, attendance, pending tasks, recent activity, AI usage and integration health. Provide permission-aware quick actions and useful empty states.

### 6.4 Event and programme management
Support learning-centred programmes: masterclasses, workshops, webinars, bootcamps, online courses, coaching and corporate/institutional training. These formats may be delivered online, in person or hybrid. ClassPilot is not initially positioned as a general-purpose platform for weddings, festivals, concerts or unrelated event categories.

Event fields include title, slug, description, category, cover, instructors, start/end dates, timezone, registration deadline, delivery mode, venue/meeting details, capacity, pricing, outcomes, prerequisites, FAQs and lifecycle status.

Lifecycle: draft, review, scheduled, published, registration open, registration closed, in progress, completed, archived and cancelled. Support create, edit, preview, duplicate, publish, unpublish, cancel and archive with permission checks and valid state transitions. Event templates must be reusable.

### 6.5 AI Masterclass Creator
Accept natural-language descriptions and optional audience, experience level, duration, sessions, delivery mode, objectives, industry, language, teaching style and pricing preferences.

Generate:
- Title, subtitle, description and value proposition.
- Target audience and pain points.
- Learning objectives and prerequisites.
- Curriculum, modules, sessions and lesson plans.
- Exercises, assignments, quizzes and answer keys.
- Suggested resources, FAQs and assessment criteria.
- Suggested pricing and marketing angles.

Users can edit, reorder, add, delete, regenerate selected sections, compare versions, restore versions and approve content. Structured outputs must be schema-validated. AI output must never silently overwrite approved content.

### 6.6 AI Content Studio
Generate and manage lesson notes, scripts, slide outlines/decks, workbooks, handouts, tutorials, code examples, case studies, assignments, quizzes, rubrics, revision guides and session summaries.

Support suitable exports such as PDF, DOCX, PPTX, TXT, Markdown and CSV. Content is versioned and associated with an event, module or lesson. Instructors can upload approved reference documents for retrieval-grounded generation. Validate, scan and restrict uploaded files.

### 6.7 AI Design Studio
Generate flyers, posters, WhatsApp status graphics, social posts, banners, countdown graphics, course covers, presentation covers and certificates.

Features: brand kits, logo and image uploads, colour and typography settings, design variations, editable text/layout elements, image replacement, regeneration, duplication and PNG/JPEG/PDF export. Clearly distinguish editable design source from flattened image exports.

### 6.8 AI Website and landing-page builder
Generate event pages from event details, curriculum, instructor profile, pricing and brand kit. Supported sections: hero, overview, benefits, learning outcomes, curriculum, instructor, pricing, registration, testimonials, FAQs, countdown, contact and footer.

Provide responsive preview, editable structured sections, theme controls, section reorder/visibility, autosave, version history, publish/unpublish, unique public URL, SEO metadata, Open Graph previews and custom-domain support as an advanced capability.

Render validated structured page data through a controlled component library. Never execute arbitrary AI-generated scripts or code in the main application.

### 6.9 Registration and forms
Build configurable forms with text, email, phone, number, dropdown, radio, checkbox, date, long-text and consent fields. Support free/paid registration, tiers, early-bird prices, coupons, capacity limits, waitlists, deadlines, duplicate detection, confirmation and export.

Registration states: pending, awaiting payment, confirmed, cancelled, refunded and waitlisted. Collect only necessary personal information and provide appropriate privacy notices and consent.

### 6.10 Payments and monetization
Initial provider: Paystack. Design a provider abstraction for future providers and currencies.

Support checkout initialization, server-side verification, signed webhooks, receipts, transaction history, pricing tiers, coupons, refunds, reconciliation and event revenue reporting. Never trust a browser success redirect. Use idempotency and immutable provider references. Grant paid access only after server-side verification. Keep platform subscription transactions separate from instructor event revenue.

### 6.11 Participant management
Participant records include identity/contact details, event, registration date, payment state, attendance, progress, submissions, grades and certificate eligibility. Provide search, filtering, segmentation, export and authorized profile updates. Segments include paid/unpaid, active/inactive, attended/absent, submitted/not submitted, completed and certificate eligible.

### 6.12 WhatsApp Command Centre
Integrate the official WhatsApp Business Platform where supported. Support eligible account connection, approved templates, consent tracking, registration/payment confirmations, reminders, announcements, permitted resource distribution, assignment notifications, follow-ups, message history and provider-supported delivery statuses.

Important platform constraint: do not promise unrestricted personal WhatsApp access, arbitrary group management or unsupported group messaging. Where group operations are unavailable, provide host-controlled setup, shareable invitation links, manual announcement preparation and compliant direct messaging. Do not use unofficial WhatsApp Web automation, session-cookie extraction or unauthorized scraping. Respect consent, opt-outs, approved templates, messaging windows, provider policies and rate limits.

### 6.13 Email and notifications
Support transactional email, in-app notifications and WhatsApp where eligible. Events include registration, payment, reminders, lesson publication, assignment deadlines, submission confirmation, results, certificates, cancellation and refunds. Separate essential transactional messages from optional marketing preferences.

### 6.14 Classroom and live sessions
Provide three delivery experiences:
1. **WhatsApp-first:** lesson announcements, approved resource distribution, participant communication, assignment notifications and host-controlled attendance/discussion workflows.
2. **Integrated online classroom:** scheduled sessions, Zoom/Google Meet links, reminders, attendance, resources and replay links.
3. **Self-paced portal:** lessons, videos/documents, progression, quizzes, assignments and completion tracking.

Session fields: title, description, start/end, timezone, instructor, delivery mode, meeting URL/venue, materials and attendance state. Support calendar views, rescheduling, reminders, calendar export and timezone correctness.

### 6.15 Learning management
Structure learning as course → module → lesson → resource/activity. Support immediate or scheduled release, sequential access, restricted content, lesson completion and learner progress dashboard.

### 6.16 AI Teaching Assistant
Answer questions using approved event/course materials, explain concepts, provide examples, summarize lessons, generate practice questions, recommend relevant lessons and escalate unresolved questions. Use retrieval-grounded answers with lesson references where possible. Clearly state uncertainty, respect instructor controls, never fabricate grades or policy, and allow the assistant to be disabled.

### 6.17 Assignments and assessments
Create assignments with instructions, attachments, deadlines and text/file submissions. Quizzes support multiple choice, multiple selection, true/false, short answer, essay and file submission. Automatically grade appropriate objective questions. AI may assist with subjective marking, but must label suggestions and support instructor review/approval. Keep grade and feedback history.

### 6.18 Certificates
Create branded templates with participant name, event, completion date, instructor signature, unique ID and QR code. Eligibility rules may include attendance, lesson completion, assignment submission, minimum score and instructor approval. Support bulk generation, PDF download, public verification, revocation and reissue. Public verification must not expose unnecessary personal data.

### 6.19 Marketing and promotion
Generate instructor-led masterclass and training promotion: captions, social posts, WhatsApp announcements, email campaigns, countdown messages, learning-outcome highlights, instructor introductions, FAQs, event descriptions and calls to action. Support campaign drafts, prospective-learner segments, scheduling, lead capture, registration follow-up, status and provider-supported performance metrics. Respect consent, unsubscribe requirements and external platform policies.

### 6.20 Automation engine
Provide event triggers, conditions and actions.

Triggers: event created/published, registration received, payment verified/failed, session approaching, lesson published, assignment due/submitted, certificate issued and event completed.

Conditions: payment/registration state, segment, event date, attendance, progress and subscription state.

Actions: send email, send permitted WhatsApp message, create in-app notification, schedule reminder, grant/revoke access, update participant state, generate report or create task.

Every execution must be logged, retryable, idempotent and pausable. Provide failure alerts and manual recovery.

### 6.21 Analytics and reporting
Event analytics: landing-page views where configured, registrations, conversion, payments, revenue, attendance, engagement, assignment completion, quiz performance, feedback and certificates.

Organization analytics: event and instructor performance, revenue, participant growth, completion and subscription usage.

Support date/event/instructor filters and CSV/PDF exports. Clearly distinguish measured, estimated and unavailable metrics.

### 6.22 Subscription and billing
Configurable plans:
- **Free:** one active event, limited AI usage, basic landing page and registration.
- **Starter:** multiple events, increased AI usage, content/design tools and participant management.
- **Professional:** advanced AI, payment and messaging integrations, automation, assessments, certificates and analytics.
- **Organization:** multiple instructors, team permissions, branding, organization analytics and higher quotas.

Support trials, upgrades, downgrades, renewals, cancellation, invoices, payment history, quota enforcement and configurable limits. Track AI usage by user, organization, event, provider, model and operation. Display quota and estimated costs.

### 6.23 Integrations
Initial integration targets:
- Paystack: payments.
- WhatsApp Business Platform: messaging.
- Resend or equivalent: transactional email.
- Zoom and Google Meet: live sessions.
- Google Calendar: scheduling.
- Cloudinary or S3-compatible object storage: assets.
- AI providers: content/design/assistant.
- Analytics and error-monitoring providers.

Every integration needs secure credential storage, setup guidance, connection state, webhook validation, error reporting, reconnection and disconnect controls. Secrets must never be exposed to the browser.

### 6.24 Platform administration and support
Platform admin dashboard for users, organizations, events, subscriptions, AI usage, integrations, payment records, support tickets, configuration, audit logs and system health. Support account suspension/restoration, plan and quota configuration, announcements and contextual help articles/tickets. Sensitive actions require elevated permissions and audit logs.

---

## 7. Primary user journeys

### Instructor journey
1. Register and verify account.
2. Create a personal workspace or organization.
3. Create an event from a blank form or AI prompt.
4. Generate and review curriculum.
5. Generate lessons, exercises and resources.
6. Create promotional designs.
7. Generate and edit landing page.
8. Configure registration and pricing.
9. Configure delivery mode and integrations.
10. Publish event.
11. Manage participants and communications.
12. Deliver sessions and track attendance.
13. Assess submissions.
14. Issue eligible certificates.
15. Review analytics and feedback.

### Participant journey
1. Open public event page.
2. Review programme, instructor, schedule and price.
3. Submit registration.
4. Complete payment when required.
5. Receive verified confirmation and access.
6. Join the relevant delivery channel/session.
7. Access lessons and resources.
8. Submit assignments and take quizzes.
9. Track progress and receive feedback.
10. Receive certificate when eligible.

### Organization journey
1. Create organization.
2. Configure branding and workspace.
3. Invite team members.
4. Assign roles and event ownership.
5. Create multiple events.
6. Monitor consolidated operations and reporting.
7. Manage subscription and usage.

---

## 8. User experience and navigation

Primary navigation:
- Dashboard
- My Events
- AI Studio
- Content Studio
- Design Studio
- Website Builder
- Participants
- WhatsApp Hub
- Classroom
- Assignments
- Certificates
- Analytics
- Automations
- Integrations
- Billing
- Settings

Use a modern, premium, accessible and responsive interface. Every form and action must include validation, loading, success, error and empty states. Provide autosave where appropriate, clear progress, previews and confirmation for destructive or externally visible actions. Support keyboard navigation and target WCAG 2.2 AA for primary workflows.

---

## 9. Technical architecture

### Recommended baseline
- Next.js, React and TypeScript.
- Tailwind CSS and accessible reusable components.
- Server-side application services and versioned API routes.
- PostgreSQL.
- Prisma ORM.
- Auth.js or a suitable managed identity provider.
- Zod validation.
- Redis and BullMQ for durable background processing.
- Provider-independent AI orchestration.
- Paystack.
- Official WhatsApp Business Platform.
- Resend or equivalent email provider.
- Cloudinary or S3-compatible storage.
- Vitest for unit/integration tests.
- Playwright for end-to-end tests.
- Structured logging, error monitoring and uptime checks.
- Vercel or equivalent application hosting with managed database/Redis.

Use a modular monolith initially, not premature microservices. Separate domains: identity, tenancy, events, AI, content, websites, registration, payments, communications, classroom, learning, assessments, certificates, analytics, billing and administration. Use separate background workers for long-running jobs.

### Architecture rules
- Server-side authorization on every protected operation.
- Tenant context derived from authenticated membership, never trusted from arbitrary client input.
- Tenant scoping for queries, files, jobs, cache keys and integrations.
- Database transactions for critical state transitions.
- Versioned migrations.
- Provider abstractions for AI, payments, messaging, email and conferencing.
- Structured logs and correlation IDs.
- Durable background jobs with retry/backoff, idempotency and failed-job visibility.
- No secrets in client bundles or committed files.
- No mock success paths in production.

---

## 10. Core data model

Suggested relational entities:

**Identity/tenancy:** User, Account, Session, Organization, OrganizationMember, Role, Permission, Invitation.

**Events:** Event, EventSettings, EventCategory, EventSchedule, Session, EventTemplate.

**Learning/content:** Course, Module, Lesson, LessonResource, ContentGeneration, ContentVersion, DesignAsset, BrandKit, Website, WebsiteVersion, ParticipantProgress.

**Registration:** Participant, Registration, Enrollment, Attendance.

**Assessment:** Assignment, AssignmentSubmission, Quiz, QuizQuestion, QuizAttempt, Grade, Feedback.

**Payments:** Payment, Refund, Coupon, PricingTier, Subscription, SubscriptionPlan, Invoice, UsageRecord.

**Communication:** Integration, WhatsAppAccount, MessageTemplate, Message, Notification, Automation, AutomationExecution, ScheduledJob.

**AI:** AIProvider, AIUsage, AIConversation, AIMessage, AIJob.

**Certificates:** CertificateTemplate, Certificate, CertificateVerification.

**Operations:** FileAsset, AuditLog, SupportTicket, SystemEvent.

Use foreign keys, unique constraints, appropriate indexes and explicit ownership. Store timestamps in UTC and retain the event timezone for display and scheduling.

---

## 11. API surface

Use versioned endpoints and consistent error envelopes. Example route groups:

- /api/v1/auth/*
- /api/v1/organizations
- /api/v1/organizations/:id/members
- /api/v1/events
- /api/v1/events/:id
- /api/v1/events/:id/publish
- /api/v1/ai/masterclass/generate
- /api/v1/ai/content/generate
- /api/v1/ai/design/generate
- /api/v1/ai/website/generate
- /api/v1/websites
- /api/v1/websites/:id/publish
- /api/v1/events/:id/register
- /api/v1/registrations
- /api/v1/payments/initialize
- /api/v1/payments/verify
- /api/v1/webhooks/paystack
- /api/v1/events/:id/participants
- /api/v1/events/:id/sessions
- /api/v1/sessions/:id/attendance
- /api/v1/assignments
- /api/v1/assignments/:id/submissions
- /api/v1/certificates
- /api/v1/certificates/verify/:code
- /api/v1/integrations/whatsapp/*
- /api/v1/communications
- /api/v1/events/:id/analytics

All endpoints must validate input, authorize the actor, enforce tenant scope, use appropriate rate limits and return documented errors.

---

## 12. Security, privacy and compliance

- Secure authentication, session management and password handling.
- Role- and resource-level authorization.
- Strict tenant isolation.
- HTTPS and managed encryption at rest.
- Secure secret management.
- Input validation, output encoding and rate limiting.
- CSRF protections where applicable.
- Secure uploads with type/size validation and scanning.
- Private storage and signed URLs for protected assets.
- Audit logs for sensitive operations.
- Data minimization, consent, export, deletion and retention controls.
- Paystack webhook signature verification and server-side transaction verification.
- AI prompt-injection protections: uploaded content is untrusted data; AI cannot directly perform privileged actions.
- Human approval for sensitive publishing, grading and communication workflows.
- Compliance design for applicable Nigerian data protection law and other jurisdictions served.

---

## 13. Non-functional requirements

### Performance
- Optimize first load and navigation.
- Paginate large datasets.
- Index query paths.
- Optimize image delivery.
- Move expensive operations to background jobs.
- Avoid N+1 database queries.

### Reliability
- Durable jobs, bounded retries and failure visibility.
- Automated backups and tested restores.
- Health checks and monitoring.
- Deployment rollback procedure.
- Graceful handling of provider outages.

### Scalability
- Stateless application where practical.
- Managed database and worker scaling.
- Storage abstraction.
- Tenant-aware quotas and resource controls.
- Caching with tenant-safe keys.

### Availability
Set 99.9% core-service availability as a future operational objective; do not claim it until measured.

### Accessibility and compatibility
Target WCAG 2.2 AA for core workflows and support current Chrome, Edge, Firefox and Safari on desktop, tablet and mobile.

---

## 14. Testing and acceptance criteria

### Unit tests
Business rules, validation, permissions, pricing, payment transitions, AI schemas, automation rules and tenant scoping.

### Integration tests
Database, authentication, tenant isolation, Paystack verification/webhooks, email, WhatsApp, AI providers and background jobs.

### End-to-end critical workflow
1. Instructor registers and creates a workspace.
2. Instructor creates an event.
3. AI generates curriculum.
4. Instructor edits and approves it.
5. Instructor generates lesson material.
6. Instructor creates and publishes an event website.
7. A separate participant account registers.
8. Payment is verified when required.
9. Participant receives the correct access.
10. Participant accesses lesson/session information.
11. Instructor records attendance.
12. Participant submits an assignment.
13. Instructor reviews and grades it.
14. Eligible certificate is generated and verifiable.
15. Analytics reflect the completed actions.

### Security tests
Cross-tenant access, role escalation, unauthorized API access, invalid sessions, malicious uploads, forged webhooks, duplicate payments and rate limits.

### Definition of module completion
A module is not complete because its UI renders. It must have real persistence, backend behavior, authorization, validation, loading/error/success states, automated tests and documentation.

---

## 15. Pilot programme: AI Website Creation Masterclass

**Working title:** Build Professional Websites with AI  
**Audience:** Beginners, entrepreneurs, students and aspiring developers.  
**Delivery:** Both WhatsApp-first communication and an integrated online classroom.  
**Planned pilot date:** December 6, 2026.

Learning outcomes:
- Understand AI-assisted website creation.
- Convert an idea into a website brief.
- Generate layouts and website content.
- Use AI website-building tools.
- Customize page sections.
- Publish a website.
- Understand domains and hosting.
- Evaluate and improve the result.

Use the pilot to validate AI curriculum generation, lesson creation, design, landing-page generation, registration, payment if applicable, participant management, communications, scheduling, attendance, assignments, certificates and analytics.

A feature must be marked unavailable or disabled until the real provider integration and end-to-end workflow have been tested. Do not simulate production success.

---

## 16. Monetization

Plans and quotas are configurable by platform administrators.

- **Free:** One active event, limited AI usage, basic landing page and registration.
- **Starter:** Multiple events, increased AI usage, content/design tools and participant management.
- **Professional:** Advanced AI, payment/messaging integrations, automation, assessments, certificates and analytics.
- **Organization:** Multiple instructors, team permissions, organization branding, consolidated analytics and higher quotas.

Future revenue: AI credit packs, premium themes, custom domains, white-label portals, enterprise onboarding and integration packages.

---

## 17. Implementation phases

### Phase 0 — Repository and engineering foundation
- Inspect repository and establish conventions.
- Create application scaffold, linting, formatting and type checking.
- Configure environment validation and safe example environment file.
- Add CI checks.
- Add documentation and implementation checklist.

### Phase 1 — Identity and platform foundation
- Authentication and profile.
- Organizations, memberships and roles.
- Tenant-aware database access.
- Dashboard shell and design system.
- Event CRUD and lifecycle.
- Unit/integration tests for permissions and tenant isolation.

### Phase 2 — AI creation and content
- AI provider abstraction.
- Masterclass/curriculum generation.
- Content Studio and versioning.
- File uploads and knowledge resources.
- AI usage accounting and background jobs.

### Phase 3 — Design and website builder
- Brand kits.
- Design generation integration.
- Structured website schema and component renderer.
- Editor, preview, publishing and SEO.
- Public event pages.

### Phase 4 — Registration and payments
- Form builder.
- Registration and participant records.
- Pricing tiers and coupons.
- Paystack checkout, webhooks, verification and reconciliation.
- Access grants and receipts.

### Phase 5 — Communications and classroom
- Email notifications.
- WhatsApp Business integration subject to provider approval.
- Templates, consent and message logs.
- Session scheduling.
- Zoom/Google Meet links.
- Attendance and participant access.

### Phase 6 — Learning and assessment
- Learning portal.
- Lessons and progress.
- Assignments and submissions.
- Quizzes and grading.
- AI Teaching Assistant with grounded responses.
- Instructor review workflows.

### Phase 7 — Certificates, automation and analytics
- Certificate templates and verification.
- Automation builder and durable execution.
- Event and organization analytics.
- Reports and exports.

### Phase 8 — Billing, administration and production hardening
- SaaS subscription billing and quotas.
- Platform admin and support.
- Security review, load testing and accessibility.
- Backup/restore validation.
- Monitoring, deployment and rollback.
- Production acceptance tests.

The December 6 pilot is a separate milestone from full-platform completion. Prioritize a tested pilot workflow; do not compromise payment, security or reliability to claim the entire platform is finished.

---

## 18. Required documentation and deliverables

Maintain:
- README.md
- docs/PRD.md
- docs/ARCHITECTURE.md
- docs/DATABASE.md
- docs/API.md
- docs/SECURITY.md
- docs/INTEGRATIONS.md
- docs/DEPLOYMENT.md
- docs/TESTING.md
- docs/ENVIRONMENT.md
- docs/ROADMAP.md
- docs/CHANGELOG.md

Deliver a working responsive application, backend, database schema and migrations, AI integrations, website builder, design/content tools, event and registration workflows, payments, participant management, communications, classroom/LMS, assessment, certificates, analytics, automation, billing, administration, tests and deployment documentation.

## 19. Instructions for implementation agents

1. Inspect the existing repository before modifying it.
2. Work in small, reviewable phases and commit coherent changes.
3. Do not overwrite or remove working functionality without justification.
4. Build real backend functionality; avoid static-only screens.
5. Never fake successful payments, messages, AI jobs or integrations.
6. Keep secrets out of source control; provide .env.example with placeholders only.
7. Enforce tenant isolation on every relevant query and job.
8. Add tests with each feature and run them before marking work complete.
9. Keep migrations reversible where practical and never edit applied production migrations.
10. Document setup, environment variables, deployment and known limitations.
11. Maintain docs/ROADMAP.md and a visible outstanding-defects list.
12. Do not mark provider-dependent functionality complete without real integration tests.
13. Report completed work, commit SHA, test results and remaining blockers after each phase.

## 20. Final product principle

ClassPilot AI must make it possible for an individual instructor to run a professional learning programme without juggling separate designers, website developers, marketers, registration administrators and classroom coordinators.

Every action must do what its interface promises. Every AI output must be editable and saved. Every payment must be verifiable. Every participant must have the correct access. Every automated action must be traceable. Every organization must have isolated data. Every important operation must recover gracefully from failure.

**ClassPilot AI — Plan. Create. Teach. Grow.**


---

## 21. AI Planning, Marketing & Lead Generation Agent

**Status:** Planned product expansion. Detailed requirements: [docs/AI-GROWTH-AGENT.md](AI-GROWTH-AGENT.md).

ClassPilot's AI Growth Agent is designed specifically to help masterclass instructors, trainers, coaches and learning organisations plan, market, fill and grow their educational programmes. It extends the learning-event workflow; it does not change ClassPilot into a general-purpose event platform.

The agent will:
- Research the needs, pain points and channels of prospective learners and training buyers.
- Develop masterclass positioning, learning offers, audience personas, campaign plans, budgets, timelines and measurable registration goals.
- Generate brand-aware flyers, captions, instructor announcements, learning-outcome content, FAQs, video scripts and complete campaign calendars.
- Create dynamic countdown campaigns and adapt schedules as programme dates, capacity and registration performance change.
- Recommend posting days and times using audience timezone, channel, content format and verified historical engagement.
- Connect eligible social accounts through official OAuth/API integrations, preview and schedule posts, publish approved content, and report provider-confirmed status.
- Discover relevant public learning communities, professional associations, institutional partners and corporate training opportunities without scraping private sources or harvesting personal contact details.
- Capture prospective learners through programme pages, forms, QR codes, campaign links, waitlists, lead magnets and approved integrations.
- Provide a lightweight CRM with source attribution, learner-interest segments, pipeline stages, activity history, consent and opt-out controls.
- Qualify and score leads transparently, recommend follow-up actions, and nurture eligible prospects through approved email and WhatsApp channels.
- Report campaign reach, engagement, leads, registrations, payments, attendance and programme conversion where reliable data is available.
- Provide a conversational agent that turns an instructor's growth objectives into plans, drafts, tasks and approved actions.

### Agent autonomy and safeguards

The agent may research, analyze, draft, recommend and prepare tasks within the user's permissions. External publishing, outreach, advertising spend and material changes to live campaigns require explicit approval or a clearly configured organization policy. Every external action must be auditable and report the actual provider result.

All lead acquisition and nurturing must respect applicable privacy law, consent, opt-outs, suppression lists, channel policies and frequency limits. Use official APIs and authorized sources; do not scrape access-controlled sources or send unsolicited bulk outreach. Lead scores and registration/revenue projections are decision-support estimates, not guarantees.

### Delivery sequence

1. Instructor planning and training-campaign foundation.
2. Prospective-learner capture and lightweight CRM.
3. Official social integrations and intelligent scheduling.
4. Consent-aware learner nurturing and institutional/corporate partnership acquisition.
5. Programme performance optimization and controlled agentic operations.

The expanded feature set reuses existing ClassPilot event, AI, design, media, website, registration, participant, payment and communications domains. It must not create duplicate sources of truth. Refer to the dedicated specification for data domains, acceptance requirements, architecture, safeguards and success measures.
