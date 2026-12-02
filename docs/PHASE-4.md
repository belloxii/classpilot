# Phase 4 — Registration and Payments

## Delivered in this phase
- Organization-scoped ticket/pricing tiers, including free tickets, ticket capacity and active/inactive flags.
- Organization-scoped percentage and fixed-amount coupons, date windows, maximum redemption counts and concurrent reservation counters.
- Public event detail and registration endpoints; published event pages link to the registration form.
- Attendee registration records with name, normalized email, optional phone, selected ticket, coupon, price snapshot and registration status.
- Event-wide and ticket-tier capacity checks protected by a PostgreSQL transaction advisory lock.
- 20-minute pending checkout holds; expired pending registrations are cleaned when a subsequent registration is attempted.
- Paystack hosted checkout initialization using server-side secret credentials.
- Callback verification against Paystack's transaction verification API; amount, currency and reference are checked before confirmation.
- Signed Paystack webhook validation using SHA-512 HMAC and timing-safe comparison.
- Idempotent payment confirmation and webhook event handling; payment and registration changes are persisted in one transaction.
- Sales dashboard for ticket types, coupons and attendee/payment status.
- Audit log entries for ticket, coupon, registration and payment actions.

## Main routes
- GET /api/public/events/:orgSlug/:eventSlug
- POST /api/public/events/:orgSlug/:eventSlug/register
- GET /api/organizations/:slug/events/:eventId/pricing
- POST /api/organizations/:slug/events/:eventId/pricing
- GET /api/organizations/:slug/events/:eventId/coupons
- POST /api/organizations/:slug/events/:eventId/coupons
- GET /api/organizations/:slug/events/:eventId/registrations
- GET /api/payments/verify?reference=...
- POST /api/webhooks/paystack
- Public registration page: /register/:orgSlug/:eventSlug
- Paystack return page: /payments/callback
- Sales dashboard: /dashboard/sales

## Paystack setup
Set these environment variables on the server/deployment:
- PAYSTACK_SECRET_KEY: secret key for hosted checkout initialization, transaction verification and webhook signature validation.
- NEXT_PUBLIC_APP_URL: canonical public app origin used for the Paystack callback URL.
- DATABASE_URL: PostgreSQL connection string.

Configure the Paystack webhook URL as 'https://YOUR_APP_HOST/api/webhooks/paystack' and subscribe to 'charge.success'. Paystack signs the raw webhook body in 'x-paystack-signature' using the Paystack secret key; the handler validates the HMAC before trusting the payload. The webhook then independently verifies the transaction with Paystack before marking it successful.

Never expose PAYSTACK_SECRET_KEY in client-side code or a NEXT_PUBLIC_ variable. The hosted checkout flow redirects attendees to Paystack; a Paystack public key is not needed by this server-redirect implementation.

## Money and payment correctness
- All stored money values are integer kobo. The dashboard accepts naira and converts to kobo.
- The server calculates discounts and final payable amounts; client-provided totals are never trusted.
- Payment confirmation requires a verified Paystack 'success' status and exact reference, amount and currency matches.
- A payment reference is unique. Repeated callbacks/webhooks do not create duplicate confirmations.
- Coupon reservations are tracked per registration so one expired checkout cannot release another attendee's coupon hold.
- The database migration is 'prisma/migrations/20261202120000_registration_payments/migration.sql'.

## Explicit limitations / production follow-up
- Live Paystack acceptance tests require a valid Paystack test secret and a reachable webhook URL. CI unit tests do not claim a live provider transaction.
- No automated email receipt, refund initiation, chargeback workflow, ticket QR code, registration form builder, CSV export or self-service attendee cancellation is included yet.
- Pending checkout holds are time-limited; production operations should monitor late provider payments and reconcile them before using high-demand ticket inventory.
- Registration throttling, bot protection and distributed rate limits need production infrastructure.
- PostgreSQL integration tests for concurrent capacity claims and a full Paystack sandbox round-trip remain required before production launch.
