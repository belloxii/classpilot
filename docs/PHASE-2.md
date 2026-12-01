# Phase 2 — AI Creation and Content Studio

## Included
- Server-only AI provider adapter using an OpenAI-compatible chat-completions API.
- Provider configuration through AI_PROVIDER, AI_BASE_URL, AI_MODEL and AI_API_KEY.
- Structured, validated generation requests for curriculum, lesson plans, slide outlines, teaching notes, assignments and quiz plans.
- Prompt construction with audience, level, teaching duration and learning outcomes.
- Strict Zod validation of generated instructional content before persistence.
- Multi-tenant StudioProject and ContentVersion models.
- Versioned content persistence and audit records.
- Tenant-scoped project listing and project/version retrieval.
- AI Studio interface with project history, generation form, structured content preview and regeneration.
- Per-user daily cap of 20 generated versions.
- Unit tests for request/response validation, prompt construction and parsing.

## API
- GET /api/organizations/:slug/studio — list projects in the authorized workspace.
- POST /api/organizations/:slug/studio/generate — generate and persist a new project or version.
- GET /api/organizations/:slug/studio/projects/:projectId — retrieve a project and its version history.

## Configure an AI provider
Set these server-side environment variables:
- AI_PROVIDER=openai (descriptive provider label)
- AI_BASE_URL=https://api.openai.com/v1
- AI_MODEL=gpt-4o-mini (or a compatible JSON-capable model)
- AI_API_KEY=your-provider-secret

For an OpenAI-compatible gateway, set AI_BASE_URL to its API root. The API key is never exposed to browser code. Do not prefix it with NEXT_PUBLIC_ or commit secrets.

## Behaviour and limits
- Provider errors, rate limits, timeouts and malformed structured output are surfaced as actionable errors.
- Generation requires an authenticated member with the workspace create_content permission.
- Project IDs are verified against the active workspace before a new version is written.
- Each saved generation is immutable and numbered sequentially within its project.
- Each user is limited to 20 saved AI generations per day. This application-level count is a basic abuse guard, not a substitute for distributed request throttling or provider budget controls.
- The AI integration is not active until a valid provider key and compatible model are configured.
- AI output is a draft and must be reviewed by an instructor. It does not claim source verification or factual accuracy.

## Tests
Vitest covers request validation, prompt composition, output schema enforcement, JSON parsing and provider configuration failure. CI also runs Prisma generation, type checking, lint and the production build. Provisioned-PostgreSQL integration and live-provider contract tests are separate deployment checks.
