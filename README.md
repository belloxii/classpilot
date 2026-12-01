# ClassPilot AI

**Plan. Create. Teach. Grow.**

ClassPilot AI is an AI-powered platform for creating, promoting, managing and delivering masterclasses, workshops, webinars, bootcamps and learning programmes.

## Project status
The product is implemented in phases. Phase 0 established the project foundation. Phase 1 adds account authentication, organization workspaces, role-based permissions, tenant-scoped event APIs and an authenticated dashboard. See docs/PHASE-STATUS.md for phase status and docs/PRD.md for product requirements.

## Technology
- Next.js App Router, React and TypeScript
- PostgreSQL and Prisma ORM
- Zod request validation
- Node.js scrypt password hashing and database-backed sessions
- Vitest unit tests

## Getting started
Requirements: Node.js 20.9+ and PostgreSQL.
1. Clone the repository.
2. Copy .env.example to .env.local.
3. Set DATABASE_URL to your PostgreSQL connection string.
4. Install dependencies: npm install.
5. Generate Prisma Client: npm run db:generate.
6. Apply the development migration: npm run db:migrate.
7. Start the app: npm run dev.

## Scripts
- npm run dev — development server
- npm run build — production build
- npm run start — production server
- npm run lint — ESLint
- npm run typecheck — TypeScript validation
- npm test — unit tests
- npm run db:generate — generate Prisma Client
- npm run db:migrate — create/apply a local migration
- npm run db:deploy — apply committed migrations in deployment

## Phase 1 API
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/logout
- GET /api/auth/me
- POST /api/organizations
- GET and POST /api/organizations/:slug/events
- PATCH and DELETE /api/organizations/:slug/events/:eventId

See docs/PHASE-1.md for endpoint details and security boundaries.

## Security
Never commit credentials, provider tokens, database URLs or private participant data. Use .env.local for local secrets and managed environment variables in hosted environments. Phase 1 is a functional foundation, not yet a production security sign-off: email verification, password reset, distributed rate limiting, CSRF/origin controls and provisioned-PostgreSQL integration tests remain outstanding.
