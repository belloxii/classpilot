# Phase 1 — Identity and platform foundation

## Included
- PostgreSQL data model managed by Prisma.
- Account registration, login, logout and current-session endpoint.
- Password hashing with Node.js scrypt and a unique random salt.
- Opaque, random database-backed sessions; only token hashes are persisted.
- Registration creates the first organization and OWNER membership atomically.
- Additional organization/workspace creation.
- OWNER, ADMIN, INSTRUCTOR and ASSISTANT role permissions.
- Server-side membership checks and tenant-scoped event CRUD.
- Event lifecycle fields and audit records.
- Sign-in, sign-up and authenticated dashboard pages.
- Unit tests for password hashing, role permissions and slug generation.

## API endpoints
| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | /api/auth/register | Create account and initial workspace |
| POST | /api/auth/login | Authenticate and issue session cookie |
| POST | /api/auth/logout | Revoke current session |
| GET | /api/auth/me | Return current user and memberships |
| POST | /api/organizations | Create another workspace |
| GET | /api/organizations/:slug/events | List workspace events |
| POST | /api/organizations/:slug/events | Create event |
| PATCH | /api/organizations/:slug/events/:eventId | Update event |
| DELETE | /api/organizations/:slug/events/:eventId | Delete event |

## Local setup
1. Install dependencies with npm install.
2. Copy .env.example to .env.local.
3. Set DATABASE_URL to a PostgreSQL connection string.
4. Generate Prisma Client with npm run db:generate.
5. Apply a development migration with npm run db:migrate.
6. Start the app with npm run dev.

## Tenant isolation
Every event query includes the authorized organization ID. The access helper resolves the organization from its slug and verifies the current user's membership. A missing membership returns the same not-found response as an unknown workspace.

## Security boundaries and remaining hardening
- Passwords use scrypt with unique random salts.
- Session tokens are cryptographically random; only SHA-256 token hashes are stored.
- Session cookies are HttpOnly, SameSite=Lax and Secure in production.
- Sessions expire after 30 days and are revoked at logout.
- Email verification and password reset are not implemented; they require a verified email delivery provider and token lifecycle.
- Before public production launch, add distributed authentication rate limiting, strict Origin/CSRF enforcement, session rotation/revocation policies, backups and PostgreSQL-backed integration/end-to-end tests.
- A successful type check and production build do not replace database-backed integration tests.
