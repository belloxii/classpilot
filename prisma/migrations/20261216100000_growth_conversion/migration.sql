-- Phase 8: goal-specific public conversion pages and first-touch attribution
ALTER TABLE "GrowthProject"
  ADD COLUMN "publicPageEnabled" BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN "whatsappJoinUrl" TEXT,
  ADD COLUMN "conversionHeadline" TEXT,
  ADD COLUMN "conversionDescription" TEXT,
  ADD COLUMN "conversionCta" TEXT;

ALTER TABLE "Lead"
  ADD COLUMN "growthProjectId" TEXT,
  ADD COLUMN "utmSource" TEXT,
  ADD COLUMN "utmMedium" TEXT,
  ADD COLUMN "utmCampaign" TEXT,
  ADD COLUMN "utmContent" TEXT,
  ADD COLUMN "landingPath" TEXT;

CREATE TYPE "GrowthConversionEventType" AS ENUM ('PAGE_VIEW', 'CTA_CLICK', 'WHATSAPP_CLICK', 'LEAD_SUBMITTED');

CREATE TABLE "GrowthConversionEvent" (
  "id" TEXT NOT NULL,
  "organizationId" TEXT NOT NULL,
  "growthProjectId" TEXT NOT NULL,
  "type" "GrowthConversionEventType" NOT NULL,
  "visitorId" TEXT,
  "source" TEXT,
  "medium" TEXT,
  "campaign" TEXT,
  "content" TEXT,
  "referrer" TEXT,
  "landingPath" TEXT,
  "metadata" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "GrowthConversionEvent_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "GrowthConversionEvent_organizationId_growthProjectId_type_createdAt_idx"
  ON "GrowthConversionEvent"("organizationId", "growthProjectId", "type", "createdAt");
CREATE INDEX "GrowthConversionEvent_growthProjectId_visitorId_createdAt_idx"
  ON "GrowthConversionEvent"("growthProjectId", "visitorId", "createdAt");
CREATE INDEX "Lead_organizationId_growthProjectId_createdAt_idx"
  ON "Lead"("organizationId", "growthProjectId", "createdAt");

ALTER TABLE "Lead" ADD CONSTRAINT "Lead_growthProjectId_fkey"
  FOREIGN KEY ("growthProjectId") REFERENCES "GrowthProject"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "GrowthConversionEvent" ADD CONSTRAINT "GrowthConversionEvent_organizationId_fkey"
  FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "GrowthConversionEvent" ADD CONSTRAINT "GrowthConversionEvent_growthProjectId_fkey"
  FOREIGN KEY ("growthProjectId") REFERENCES "GrowthProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;
