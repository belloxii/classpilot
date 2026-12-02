# Phase 6 — Learning and Assessment
## Delivered
- Course hierarchy: event → learning modules → lessons → assignments and quizzes.
- Draft/published state, scheduled module/lesson release and optional sequential module access.
- Secure learner access using one-time email magic links for confirmed registrations. Tokens are hashed at rest, expire after 15 minutes and are single-use; learner sessions are HttpOnly cookies.
- Learner portal with lesson navigation, completion tracking, assignment submissions, quiz attempts and progress summary.
- Server-side quiz scoring using private answer keys; correct answers are not sent to the browser before submission.
- Instructor assignment inbox and manual grading with score bounds and feedback.
- Grounded AI Teaching Assistant that retrieves only published course lessons, cites lesson references, flags questions requiring instructor follow-up and can be disabled per event.
- Tenant-scoped authoring, grading and learner access checks.
## Routes
- POST /api/learn/access — request a secure learner link.
- GET /api/learn/access/verify?token=... — exchange one-time token for learner session.
- GET /api/learn/:orgSlug/:eventSlug — learner course and progress.
- POST /api/learn/:orgSlug/:eventSlug/progress
- POST /api/learn/:orgSlug/:eventSlug/assignments
- POST /api/learn/:orgSlug/:eventSlug/quizzes
- POST /api/learn/:orgSlug/:eventSlug/assistant
- GET/POST /api/organizations/:slug/events/:eventId/learning
- PATCH /api/organizations/:slug/events/:eventId/learning — instructor AI assistant toggle.
- GET /api/organizations/:slug/submissions
- PATCH /api/organizations/:slug/submissions/:submissionId
- Instructor UI: /dashboard/learning and /dashboard/learning/submissions
- Learner UI: /learn/:orgSlug/:eventSlug
## Configuration and migration
- Uses Phase 5 Resend configuration: RESEND_API_KEY, EMAIL_FROM and NEXT_PUBLIC_APP_URL.
- Apply the migration with `npm run db:deploy`.
## Security and acceptance limitations
- Only confirmed registrations can request learner access. Email lookup responses do not disclose whether a registration exists.
- Access links are single-use and expire after 15 minutes. Session tokens are hashed in the database and held in HttpOnly cookies.
- Lesson, assignment and quiz reads/writes are checked against the learner's confirmed event registration. Sequential lesson completion is enforced server-side.
- Quiz answer keys remain server-side until the attempt is submitted.
- AI responses are constrained to published course content and cite only retrieved lesson IDs; the instructor can disable the assistant.
- Email delivery requires valid Resend credentials. Live email acceptance has not been performed in CI.
- Add distributed request throttling for learner link requests and AI questions, durable AI usage accounting, rich media playback, learner self-service profile controls, assignment file uploads, rubric-based grading, quiz question banks/randomization, discussion forums and PostgreSQL-backed end-to-end tests in subsequent hardening.

## CI and merge record
- Final tested PR head: `c9a5b0b48411a0228b2e9fc02b8e6fc2a0d57337`.
- GitHub Actions push and pull-request workflows both passed: Prisma Client generation, 43 unit tests, TypeScript, ESLint and production build.
- Merged to `main` as `97d9713ec1d22e68f4ef3f85ebd7608ead4c327b` (PR #6).
