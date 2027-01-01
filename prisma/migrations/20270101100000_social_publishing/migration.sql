CREATE TYPE "SocialProvider" AS ENUM ('LINKEDIN','X');
CREATE TYPE "SocialConnectionStatus" AS ENUM ('CONNECTED','EXPIRED','REVOKED');
CREATE TYPE "ScheduledPostStatus" AS ENUM ('SCHEDULED','PROCESSING','PUBLISHED','FAILED','CANCELLED');

CREATE TABLE "SocialAccount" (
 "id" TEXT NOT NULL,
 "organizationId" TEXT NOT NULL,
 "connectedById" TEXT NOT NULL,
 "provider" "SocialProvider" NOT NULL,
 "externalAccountId" TEXT NOT NULL,
 "handle" TEXT NOT NULL,
 "displayName" TEXT,
 "accessTokenEncrypted" TEXT NOT NULL,
 "refreshTokenEncrypted" TEXT,
 "scopes" TEXT NOT NULL,
 "expiresAt" TIMESTAMP(3),
 "status" "SocialConnectionStatus" NOT NULL DEFAULT 'CONNECTED',
 "lastError" TEXT,
 "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 "updatedAt" TIMESTAMP(3) NOT NULL,
 CONSTRAINT "SocialAccount_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "SocialOAuthState" (
 "id" TEXT NOT NULL,
 "stateHash" TEXT NOT NULL,
 "provider" "SocialProvider" NOT NULL,
 "organizationId" TEXT NOT NULL,
 "userId" TEXT NOT NULL,
 "projectId" TEXT NOT NULL,
 "verifierEncrypted" TEXT,
 "expiresAt" TIMESTAMP(3) NOT NULL,
 "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT "SocialOAuthState_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "ScheduledPost" (
 "id" TEXT NOT NULL,
 "organizationId" TEXT NOT NULL,
 "growthProjectId" TEXT NOT NULL,
 "campaignId" TEXT NOT NULL,
 "assetId" TEXT NOT NULL,
 "socialAccountId" TEXT NOT NULL,
 "createdById" TEXT NOT NULL,
 "provider" "SocialProvider" NOT NULL,
 "content" TEXT NOT NULL,
 "scheduledAt" TIMESTAMP(3) NOT NULL,
 "timezone" TEXT NOT NULL,
 "status" "ScheduledPostStatus" NOT NULL DEFAULT 'SCHEDULED',
 "idempotencyKey" TEXT NOT NULL,
 "providerPostId" TEXT,
 "publishedAt" TIMESTAMP(3),
 "attempts" INTEGER NOT NULL DEFAULT 0,
 "lockedAt" TIMESTAMP(3),
 "lastError" TEXT,
 "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 "updatedAt" TIMESTAMP(3) NOT NULL,
 CONSTRAINT "ScheduledPost_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "SocialAccount_org_provider_external_key" ON "SocialAccount"("organizationId","provider","externalAccountId");
CREATE INDEX "SocialAccount_org_provider_status_idx" ON "SocialAccount"("organizationId","provider","status");
CREATE UNIQUE INDEX "SocialOAuthState_stateHash_key" ON "SocialOAuthState"("stateHash");
CREATE INDEX "SocialOAuthState_expiresAt_idx" ON "SocialOAuthState"("expiresAt");
CREATE UNIQUE INDEX "ScheduledPost_idempotencyKey_key" ON "ScheduledPost"("idempotencyKey");
CREATE INDEX "ScheduledPost_status_scheduledAt_idx" ON "ScheduledPost"("status","scheduledAt");
CREATE INDEX "ScheduledPost_org_project_status_scheduledAt_idx" ON "ScheduledPost"("organizationId","growthProjectId","status","scheduledAt");
CREATE INDEX "ScheduledPost_account_status_scheduledAt_idx" ON "ScheduledPost"("socialAccountId","status","scheduledAt");

ALTER TABLE "SocialAccount" ADD CONSTRAINT "SocialAccount_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "SocialAccount" ADD CONSTRAINT "SocialAccount_connectedById_fkey" FOREIGN KEY ("connectedById") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "SocialOAuthState" ADD CONSTRAINT "SocialOAuthState_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "SocialOAuthState" ADD CONSTRAINT "SocialOAuthState_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ScheduledPost" ADD CONSTRAINT "ScheduledPost_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ScheduledPost" ADD CONSTRAINT "ScheduledPost_growthProjectId_fkey" FOREIGN KEY ("growthProjectId") REFERENCES "GrowthProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ScheduledPost" ADD CONSTRAINT "ScheduledPost_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "GrowthCampaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ScheduledPost" ADD CONSTRAINT "ScheduledPost_assetId_fkey" FOREIGN KEY ("assetId") REFERENCES "GrowthCampaignAsset"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ScheduledPost" ADD CONSTRAINT "ScheduledPost_socialAccountId_fkey" FOREIGN KEY ("socialAccountId") REFERENCES "SocialAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ScheduledPost" ADD CONSTRAINT "ScheduledPost_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
