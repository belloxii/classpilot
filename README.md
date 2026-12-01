# ClassPilot AI

**Plan. Create. Teach. Grow.**

ClassPilot AI helps instructors create, promote, manage and deliver masterclasses, workshops, webinars, bootcamps and learning programmes.

## Current implementation
- Phase 0: product requirements, Next.js app foundation and public landing page.
- Phase 1: PostgreSQL/Prisma, accounts, sessions, organization workspaces, role permissions, tenant-scoped event APIs and dashboard.
- Phase 2: AI Studio for curriculum, lesson plans, slide outlines, teaching notes, assignments and quiz plans, with project history and versioning.

See docs/PRD.md, docs/PHASE-1.md, docs/PHASE-2.md and docs/PHASE-STATUS.md.

## Technology
- Next.js App Router, React and TypeScript
- PostgreSQL and Prisma ORM
- Zod request/response validation
- Node.js scrypt password hashing and database-backed sessions
- OpenAI-compatible AI provider adapter (server-only)
- Vitest

## Getting started
Requirements: Node.js 20.9+ and PostgreSQL.
1. Copy .env.example to .env.local.
2. Set DATABASE_URL and the AI provider variables.
3. Install dependencies: npm install.
4. Generate Prisma Client: npm run db:generate.
5. Apply migrations: npm run db:migrate.
6. Start the app: npm run dev.

## AI provider configuration
Set AI_PROVIDER, AI_BASE_URL, AI_MODEL and AI_API_KEY in server-side environment variables. The default endpoint is the OpenAI-compatible /chat/completions endpoint and the default model is gpt-4o-mini. The secret is never exposed to client-side code. Generation returns a clear configuration error until a valid API key is provided.

## Phase 2 endpoints
- GET /api/organizations/:slug/studio
- POST /api/organizations/:slug/studio/generate
- GET /api/organizations/:slug/studio/projects/:projectId

## Scripts
npm run dev · npm run build · npm run start · npm run lint · npm run typecheck · npm test · npm run db:generate · npm run db:migrate · npm run db:deploy

## Security and responsible AI
AI access is restricted by organization membership and role. Project lookups are scoped to the active organization. Generated content is validated before persistence and stored as immutable versions. Daily generation is capped per user. AI output is a draft: instructors must review facts, examples and timing. Do not commit secrets or private learner information.
