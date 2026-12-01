# ClassPilot AI — Phase Status

Last updated: 2026-12-01

## Completed
- [x] Phase 0: product requirements, application scaffold, landing page and engineering documentation.
- [x] Phase 1: PostgreSQL/Prisma data model, migrations, authentication, workspaces, roles, tenant-scoped event APIs and dashboard.
- [x] Phase 2: server-side AI provider adapter and secret configuration.
- [x] Phase 2: validated curriculum, lesson plan, slide outline, teaching notes, assignment and quiz generation.
- [x] Phase 2: tenant-scoped AI Studio projects and immutable content versions.
- [x] Phase 2: AI Studio UI, project history, content preview and regeneration.
- [x] Phase 2: daily per-user generation cap and audit logging.
- [x] Phase 2: unit tests for prompt generation, schema validation and response parsing.

## Verification
CI is required to pass on the final Phase 2 commit before merging to main:
- [ ] Prisma Client generation.
- [ ] Unit tests.
- [ ] TypeScript type check.
- [ ] ESLint.
- [ ] Production Next.js build.

## Remaining
- [ ] Configure a real AI provider secret and model in deployment.
- [ ] Add live-provider contract and PostgreSQL integration tests.
- [ ] Add durable background jobs for long-running generation.
- [ ] Add AI token/cost metering and distributed abuse controls.
- [ ] Add document export and secure reference-file uploads.

## Important
AI generation returns drafts, not verified facts. Review all generated materials before delivery. Phase 2 is not considered production-ready until a provider is configured and end-to-end acceptance tests have passed.
