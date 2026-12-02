# Phase 5 — Communications and Classroom
## Included
- Persisted organization notification preferences, in-app notifications, message templates and delivery logs.
- Resend email adapter that fails closed when credentials are missing or the provider rejects a send.
- Official WhatsApp Cloud API template adapter. Sends require a provider-approved template and explicit attendee transactional opt-in; no WhatsApp Web automation.
- Session scheduling with event association, timezone, delivery mode and meeting URL/venue.
- Attendance records restricted to confirmed attendees belonging to the session's event and organization.
- Authenticated session reminder endpoint for an external scheduler.
## Routes
- GET/PATCH /api/organizations/:slug/notifications/preferences
- GET/PATCH /api/organizations/:slug/notifications
- GET/POST /api/organizations/:slug/templates
- GET/POST /api/organizations/:slug/messages
- GET/POST /api/organizations/:slug/sessions
- GET/POST /api/organizations/:slug/sessions/:sessionId/attendance
- POST /api/cron/session-reminders (Bearer CRON_SECRET)
## Configuration
RESEND_API_KEY and EMAIL_FROM; WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID and WHATSAPP_API_VERSION; CRON_SECRET. Configure an external scheduler to call the reminder endpoint every 10–15 minutes.
## Limitations and acceptance
- No provider credentials are committed; live email/WhatsApp acceptance is not claimed.
- WhatsApp template approval must be completed in WhatsApp Manager.
- Provider delivery/read status webhooks are not implemented.
- Reminder endpoint is a lightweight scheduled route, not a durable queue; large campaigns need a queue and provider rate limiting.
- Meeting URLs are entered by instructors; OAuth provisioning for Zoom/Google Meet is not included.
- Attendance is instructor-recorded; learner self check-in is not included.
- Run a real provider test and a scheduled reminder test before production use.