# Architecture — ClassPilot AI

## Initial approach

Start with a modular monolith using the Next.js App Router and server-side application services. Do not introduce microservices before operational needs justify them. Run long-running work in durable background workers when those modules are introduced.

## Domain boundaries

- Identity and authentication
- Organizations and tenancy
- Events and schedules
- AI orchestration
- Content and media
- Websites and publishing
- Registration and participants
- Payments
- Communications and notifications
- Classroom and learning
- Assessments and certificates
- Automation and analytics
- Subscriptions and platform administration

## Data isolation

Tenant context must be derived from the authenticated user's active organization membership. Never trust a tenant ID supplied only by the browser. Every organization-owned query, file operation, job, cache key and integration must be scoped to the tenant. Add explicit cross-tenant denial tests.

## Integration boundaries

Wrap AI, payment, messaging, email, storage and conferencing vendors behind application interfaces. Provider-specific code belongs in integration adapters; business logic must not depend directly on one vendor's SDK.

## Reliability

Critical state transitions use database transactions and idempotency keys. Background work must be persistent, retryable with bounded backoff and observable. Webhooks must be authenticated and safe to replay. Keep structured logs and correlation IDs while excluding secrets and unnecessary personal data.

## Security

Validate inputs at API boundaries, authorize on the server, protect secrets, restrict file access, log sensitive administrative actions and treat uploaded content as untrusted. AI-generated websites are structured data rendered through approved components; arbitrary generated scripts must never execute.

## Initial stack

Next.js, React, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Zod, Redis/BullMQ when background jobs are introduced, Vitest, Playwright and managed hosting. Exact provider choices are recorded in the environment and integration documentation as they are approved.
