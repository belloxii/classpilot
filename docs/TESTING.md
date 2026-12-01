# Testing Strategy

## Quality gate

A feature is not complete because its screen renders. It must have tested business logic, persistence, authorization, validation, error handling and documented behavior.

## Test layers
- Unit: domain rules, validation, permissions, pricing and state transitions.
- Integration: database repositories, authentication, tenant scoping, provider adapters and webhook handling.
- End-to-end: instructor and participant journeys in a browser.
- Security: cross-tenant access, role escalation, forged webhooks, malicious uploads and rate limiting.

## Critical end-to-end journey
1. Instructor signs up and creates a workspace.
2. Instructor creates an event and curriculum.
3. Instructor publishes a landing page.
4. A separate participant registers.
5. Payment is verified if the event is paid.
6. Participant receives only the correct event access.
7. Instructor publishes a lesson and records attendance.
8. Participant submits an assignment.
9. Instructor reviews the submission.
10. Eligible certificate is issued and publicly verifiable.
11. Analytics reflect the actual activity.

## Current baseline

The repository is in its initial scaffold phase. Run npm install, npm run lint, npm run typecheck and npm run build after cloning. CI and test frameworks will be added with the first application feature phase; do not report checks as passing until they have actually run.
