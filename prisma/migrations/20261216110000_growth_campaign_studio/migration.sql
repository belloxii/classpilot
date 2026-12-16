CREATE TYPE "GrowthCampaignStatus" AS ENUM ('DRAFT','ACTIVE','PAUSED','COMPLETED','ARCHIVED');
CREATE TYPE "GrowthAssetStatus" AS ENUM ('DRAFT','IN_REVIEW','APPROVED','ARCHIVED');
CREATE TYPE "GrowthChannel" AS ENUM ('WHATSAPP','EMAIL','INSTAGRAM','FACEBOOK','LINKEDIN','X','TIKTOK','WEBSITE','OFFLINE');

CREATE TABLE "GrowthCampaign" (
 "id" TEXT NOT NULL,
 "organizationId" TEXT NOT NULL,
 "growthProjectId" TEXT NOT NULL,
 "createdById" TEXT NOT NULL,
 "name" TEXT NOT NULL,
 "objective" TEXT NOT NULL,
 "status" "GrowthCampaignStatus" NOT NULL DEFAULT 'DRAFT',
 "startsAt" TIMESTAMP(3),
 "endsAt" TIMESTAMP(3),
 "strategy" JSONB,
 "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 "updatedAt" TIMESTAMP(3) NOT NULL,
 CONSTRAINT "GrowthCampaign_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "GrowthCampaignAsset" (
 "id" TEXT NOT NULL,
 "organizationId" TEXT NOT NULL,
 "campaignId" TEXT NOT NULL,
 "createdById" TEXT NOT NULL,
 "channel" "GrowthChannel" NOT NULL,
 "format" TEXT NOT NULL,
 "title" TEXT NOT NULL,
 "content" TEXT NOT NULL,
 "callToAction" TEXT,
 "scheduledFor" TIMESTAMP(3),
 "status" "GrowthAssetStatus" NOT NULL DEFAULT 'DRAFT',
 "version" INTEGER NOT NULL DEFAULT 1,
 "approvedAt" TIMESTAMP(3),
 "approvedById" TEXT,
 "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 "updatedAt" TIMESTAMP(3) NOT NULL,
 CONSTRAINT "GrowthCampaignAsset_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "GrowthCampaign_organizationId_growthProjectId_status_updatedAt_idx" ON "GrowthCampaign"("organizationId","growthProjectId","status","updatedAt");
CREATE INDEX "GrowthCampaignAsset_organizationId_campaignId_status_scheduledFor_idx" ON "GrowthCampaignAsset"("organizationId","campaignId","status","scheduledFor");
ALTER TABLE "GrowthCampaign" ADD CONSTRAINT "GrowthCampaign_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "GrowthCampaign" ADD CONSTRAINT "GrowthCampaign_growthProjectId_fkey" FOREIGN KEY ("growthProjectId") REFERENCES "GrowthProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "GrowthCampaign" ADD CONSTRAINT "GrowthCampaign_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "GrowthCampaignAsset" ADD CONSTRAINT "GrowthCampaignAsset_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "GrowthCampaignAsset" ADD CONSTRAINT "GrowthCampaignAsset_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "GrowthCampaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "GrowthCampaignAsset" ADD CONSTRAINT "GrowthCampaignAsset_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
