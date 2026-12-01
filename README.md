# ClassPilot AI

**Plan. Create. Teach. Grow.**

ClassPilot AI is an AI-powered platform for creating, promoting, managing and delivering masterclasses, workshops, webinars, bootcamps and learning programmes.

## Project status

The repository is being built in phases. The complete product requirements are in [docs/PRD.md](docs/PRD.md). The current application is the initial public product shell; authentication, persistence and event operations are implemented in later phases and must not be assumed to be available yet.

## Technology baseline

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- PostgreSQL and Prisma (Phase 1)
- Zod validation
- Vitest and Playwright (test coverage added alongside feature phases)

## Getting started

Requirements: Node.js 20.9+ and npm.

1. Clone the repository.
2. Copy .env.example to .env.local.
3. Install dependencies with npm install.
4. Start the development server with npm run dev.
5. Open http://localhost:3000.

## Scripts

- npm run dev — development server
- npm run build — production build
- npm run start — production server
- npm run lint — ESLint
- npm run typecheck — TypeScript validation

## Documentation

- [Product requirements](docs/PRD.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Environment variables](docs/ENVIRONMENT.md)
- [Testing strategy](docs/TESTING.md)

## Security

Never commit real credentials, provider tokens, database URLs or private participant data. Use .env.local for local secrets and managed environment variables in hosted environments. Do not enable production payment or messaging until webhook verification, consent and end-to-end tests are complete.
