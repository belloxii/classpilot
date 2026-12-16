ALTER TABLE "Lead" ADD COLUMN "whatsappMarketingConsent" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Lead" ADD COLUMN "whatsappConsentAt" TIMESTAMP(3);