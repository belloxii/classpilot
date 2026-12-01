# Environment Configuration

Copy .env.example to .env.local for local development. Never commit .env.local or real secrets.

## Application
- NEXT_PUBLIC_APP_URL: public application URL; use http://localhost:3000 locally.

## Database — Phase 1
- DATABASE_URL: PostgreSQL connection string. Keep it server-only.

## Authentication — Phase 1
- AUTH_SECRET: strong random secret generated for the environment.
- AUTH_URL: canonical application URL for the authentication setup in use.

## AI — Phase 2
- AI_PROVIDER: selected provider identifier.
- AI_API_KEY: server-side provider key. Never expose it through NEXT_PUBLIC variables.

## Paystack — Phase 4
- PAYSTACK_SECRET_KEY: server-side secret key.
- PAYSTACK_PUBLIC_KEY: public checkout key where required.
- PAYSTACK_WEBHOOK_SECRET: verification secret/configuration required by the chosen webhook implementation.

## Email — Phase 5
- RESEND_API_KEY: server-side email provider key.
- EMAIL_FROM: verified sender identity.

## WhatsApp — Phase 5
- WHATSAPP_ACCESS_TOKEN
- WHATSAPP_PHONE_NUMBER_ID
- WHATSAPP_BUSINESS_ACCOUNT_ID
- WHATSAPP_WEBHOOK_VERIFY_TOKEN

Only configure variables for integrations that are actually implemented. Validate required variables at application startup or at the boundary where the integration is used. Do not silently substitute fake credentials.
