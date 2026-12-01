# Phase 3 — Brand, Media and Website Builder

## Included
- Organization-scoped brand kits (logo URL, primary/accent colours, font family and brand voice).
- Organization-scoped media library with metadata, image URLs, generation prompt and provider metadata.
- Server-side OpenAI-compatible Images API adapter using AI_API_KEY and AI_IMAGE_MODEL.
- Generated images are uploaded to Cloudinary before they are persisted; provider output is not exposed as an untracked temporary URL.
- Daily limit of 10 generated images per user and workspace.
- Strict Zod page document schema with a fixed component allow-list. The renderer uses React text nodes and never executes arbitrary HTML or scripts.
- Event website editor with preview, save-draft and publish actions.
- Immutable page version history.
- Public event pages at /e/:organizationSlug/:eventSlug with server-rendered SEO metadata and Open Graph details.
- Workspace role checks and audit records for design changes, image generation and website publishing.

## Routes
- GET/PUT /api/organizations/:slug/brand-kit
- GET/POST /api/organizations/:slug/media
- POST /api/organizations/:slug/images/generate
- GET/POST /api/organizations/:slug/websites
- GET /e/:organizationSlug/:eventSlug (published public page)

## Configuration
- AI_API_KEY: server-side provider secret (reuse the Phase 2 key).
- AI_BASE_URL: OpenAI-compatible API root (reuse Phase 2 setting).
- AI_IMAGE_MODEL: image model identifier; defaults to gpt-image-1.
- CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET: required for durable generated-image storage.
- Do not expose secrets through NEXT_PUBLIC_ variables or commit them.

## Safety and limitations
- Page JSON is validated against a fixed section allow-list, bounded text lengths and safe theme colours. Arbitrary HTML, scripts and event handlers are not accepted.
- Public pages are served only when both the event and its page are published.
- Media URLs must be public HTTP(S) URLs without embedded credentials. URL import records metadata only; direct binary file uploads and asset deletion are not part of this phase.
- AI image generation is provider-dependent and remains unavailable until image API access and Cloudinary storage are configured. No provider success is simulated.
- Registration, payment checkout and participant capture are Phase 4; public pages display a registration-coming-soon message rather than pretending registration is active.
- Website schema is editable as validated JSON in this initial editor; visual drag-and-drop editing is a future enhancement.

## Tests
Vitest covers the page schema, unsupported component rejection, theme colour validation, section limits, brand validation and safe image URL validation. CI runs Prisma generation, unit tests, TypeScript, ESLint and production build. Live image-provider and Cloudinary integration checks require deployment credentials.
