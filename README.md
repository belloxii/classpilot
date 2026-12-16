# ClassPilot AI

**Plan. Create. Teach. Grow.**

ClassPilot AI is an AI-assisted platform for planning, creating, promoting and managing learning events such as masterclasses, workshops, webinars, bootcamps and training programmes.

ClassPilot is built around a powerful growth principle: one of the best ways for a person or organization to build awareness, attract prospective customers and create a lasting community is to share useful knowledge through trainings, workshops and masterclasses. These experiences demonstrate expertise, build trust and give people a meaningful reason to engage.

ClassPilot simplifies that process. It helps instructors, businesses, creators and organizations turn what they know into valuable learning experiences—from planning the programme and creating teaching materials to promoting it, capturing prospective learners, managing registration and payments, delivering the training and continuing the relationship afterwards. It is more than event administration: it helps people use education as a practical way to grow an audience and community.

> ClassPilot is being developed in phases. The feature checklist below distinguishes implemented foundations from work that is still planned. A checked item is not, by itself, a claim of production readiness.

## Product capabilities

The product direction brings together:

- **AI content creation:** structured curricula, lesson plans, slide outlines, teaching notes, assignments and quizzes.
- **Growth Projects:** goal-driven projects for growing a WhatsApp community, selling a product or service, creating awareness, generating qualified leads, hosting training or building an engaged community. Each project has one primary objective, optional supporting objectives, a target audience and success metric, plus an AI-generated strategy draft.
- **AI Growth Agent (planned expansion):** build on Growth Projects with goal-specific conversion experiences, campaign planning, brand-aware assets, publishing, consent-aware nurturing and outcome analytics.
- **Content Studio:** review, edit and manage generated learning content with version history.
- **Event websites:** brand kits, media library, page editing, preview, versioning and publishing.
- **Registration and payments:** attendee registration, pricing tiers, coupons, capacity limits and Paystack payment workflows.
- **Communications:** transactional email and WhatsApp Cloud API adapters, templates, consent preferences and delivery logs.
- **Class operations:** session scheduling, meeting links and manual attendance.

Goal-specific conversion experiences, public lead capture/attribution, campaign creation and publishing, durable nurturing, advanced analytics, autonomous optimisation and SaaS billing remain roadmap areas unless explicitly marked complete in the phase-status documentation. ClassPilot's primary market is masterclass and training organisers; workshops, webinars and bootcamps are adjacent learning formats, not a shift to general-purpose event management.

## Current implementation snapshot

### Completed foundations

- [x] Next.js application scaffold, public landing page, product requirements and engineering foundation.
- [x] CI workflow.
- [x] PostgreSQL and Prisma data models.
- [x] Authentication, organization workspaces and role permissions.
- [x] Tenant-aware event management and authenticated dashboard.
- [x] Growth Project foundation: objective-led project creation, targets, lifecycle status and validated AI strategy generation.
- [x] AI provider abstraction with server-side secret handling.
- [x] Structured learning-content generation and Content Studio editing/version history.
- [x] Brand kits, media library, page schema and website editor.
- [x] Website preview, versioning, publishing and public event pages.
- [x] Attendee registration, participant records, pricing tiers, coupons and capacity limits.
- [x] Paystack initialization, signed webhooks, server-side verification and idempotent payment ledger.
- [x] Resend email adapter and persisted notification preferences.
- [x] WhatsApp Cloud API template adapter, consent capture, message templates and delivery logs.
- [x] Session scheduling, meeting links and manual attendance.

### Remaining work

- [ ] Production email verification, password reset and distributed authentication rate limiting.
- [ ] Secure reference uploads, durable background jobs, retries and AI token/cost accounting.
- [ ] Payment receipts and refund workflows.
- [ ] Provider delivery-status callbacks, durable campaign queue, conferencing OAuth and learner self check-in.
- [ ] Learning portal, lesson progress, assignments, submissions, quizzes and grading.
- [ ] Grounded AI Teaching Assistant with instructor controls.
- [ ] Certificate templates and public verification.
- [ ] Durable automation workflows, analytics, reports and exports.
- [ ] SaaS subscriptions, plans, quotas, platform administration and support.
- [ ] Production security, accessibility, load testing, backups, monitoring, deployment and rollback verification.

## Technology stack

- **Application:** Next.js 15, React 19 and TypeScript
- **Database:** PostgreSQL
- **ORM and migrations:** Prisma 6
- **Validation:** Zod
- **Styling:** Tailwind CSS 4
- **Testing:** Vitest
- **Payments:** Paystack integration
- **Email:** Resend adapter
- **Messaging:** WhatsApp Cloud API template adapter

## Run locally

### Requirements

- Node.js compatible with the installed Next.js 15 dependencies
- npm
- PostgreSQL

### Setup

```bash
git clone https://github.com/belloxii/classpilot.git
cd classpilot
npm install
```

Configure the environment variables required by the application using the repository's environment example and setup documentation. Do not commit API keys, database passwords, signing secrets or production credentials.

Generate the Prisma client and apply the database migrations:

```bash
npm run db:generate
npm run db:migrate
```

Start the development server:

```bash
npm run dev
```

The application is served by Next.js at [http://localhost:3000](http://localhost:3000).

### Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript checks |
| `npm test` | Run the Vitest test suite |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Run development database migrations |
| `npm run db:deploy` | Apply committed migrations |

## Project structure

The repository is organized as a Next.js application with supporting product, database and engineering documentation. The Prisma schema and migrations define the persistence layer. Product requirements and implementation decisions are maintained in the `docs/` directory.

## Engineering principles

1. **Real workflows over mock success:** an action should only report success after the underlying operation succeeds.
2. **Tenant isolation:** organization data and operations must be scoped to the active tenant and authorized role.
3. **Instructor control:** AI-generated material remains editable and subject to human review.
4. **Secure integrations:** provider credentials stay server-side, and webhooks must be verified.
5. **Testable delivery:** changes should include appropriate tests, type checks, linting and build verification.
6. **Honest status:** integrations that require credentials or provider approval must be labelled accordingly.

## Development roadmap

The detailed product requirements and phased implementation plan are maintained in [docs/PRD.md](docs/PRD.md) and the repository's roadmap documentation.

The December 6, 2026 AI Website Creation Masterclass is an initial pilot milestone. It is not a declaration that every planned ClassPilot module is complete or production-ready.

## Contributing

For changes, keep work focused and reviewable. Include tests and update documentation when behavior, configuration or setup instructions change. Never include real credentials or private participant data in commits.

## Project

- **Repository:** [github.com/belloxii/classpilot](https://github.com/belloxii/classpilot)
- **Maintainer:** [Ridwan Bello](https://github.com/belloxii)
- **Portfolio:** [dev-ridwan.vercel.app](https://dev-ridwan.vercel.app/)
