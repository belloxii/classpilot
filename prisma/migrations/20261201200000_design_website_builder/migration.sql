CREATE TYPE "MediaKind" AS ENUM ('IMAGE', 'LOGO', 'BANNER', 'ILLUSTRATION');
CREATE TYPE "PageStatus" AS ENUM ('DRAFT', 'PUBLISHED');
CREATE TABLE "BrandKit" (
  "id" TEXT NOT NULL, "organizationId" TEXT NOT NULL, "logoUrl" TEXT,
  "primaryColor" TEXT NOT NULL DEFAULT '#146b50', "accentColor" TEXT NOT NULL DEFAULT '#c9f36a',
  "fontFamily" TEXT NOT NULL DEFAULT 'DM Sans', "brandVoice" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "BrandKit_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "MediaAsset" (
  "id" TEXT NOT NULL, "organizationId" TEXT NOT NULL, "createdById" TEXT NOT NULL,
  "kind" "MediaKind" NOT NULL DEFAULT 'IMAGE', "title" TEXT NOT NULL, "url" TEXT NOT NULL,
  "mimeType" TEXT NOT NULL DEFAULT 'image/png', "prompt" TEXT, "provider" TEXT,
  "width" INTEGER, "height" INTEGER, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "MediaAsset_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "SitePage" (
  "id" TEXT NOT NULL, "organizationId" TEXT NOT NULL, "eventId" TEXT NOT NULL,
  "title" TEXT NOT NULL, "description" TEXT, "schema" JSONB NOT NULL,
  "status" "PageStatus" NOT NULL DEFAULT 'DRAFT', "currentVersion" INTEGER NOT NULL DEFAULT 1,
  "publishedAt" TIMESTAMP(3), "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL, CONSTRAINT "SitePage_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "SitePageVersion" (
  "id" TEXT NOT NULL, "sitePageId" TEXT NOT NULL, "createdById" TEXT NOT NULL,
  "version" INTEGER NOT NULL, "schema" JSONB NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SitePageVersion_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "BrandKit_organizationId_key" ON "BrandKit"("organizationId");
CREATE INDEX "MediaAsset_organizationId_createdAt_idx" ON "MediaAsset"("organizationId","createdAt");
CREATE INDEX "MediaAsset_createdById_createdAt_idx" ON "MediaAsset"("createdById","createdAt");
CREATE UNIQUE INDEX "SitePage_eventId_key" ON "SitePage"("eventId");
CREATE INDEX "SitePage_organizationId_status_updatedAt_idx" ON "SitePage"("organizationId","status","updatedAt");
CREATE UNIQUE INDEX "SitePageVersion_sitePageId_version_key" ON "SitePageVersion"("sitePageId","version");
CREATE INDEX "SitePageVersion_sitePageId_createdAt_idx" ON "SitePageVersion"("sitePageId","createdAt");
ALTER TABLE "BrandKit" ADD CONSTRAINT "BrandKit_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "MediaAsset" ADD CONSTRAINT "MediaAsset_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "MediaAsset" ADD CONSTRAINT "MediaAsset_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "SitePage" ADD CONSTRAINT "SitePage_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "SitePage" ADD CONSTRAINT "SitePage_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "SitePageVersion" ADD CONSTRAINT "SitePageVersion_sitePageId_fkey" FOREIGN KEY ("sitePageId") REFERENCES "SitePage"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "SitePageVersion" ADD CONSTRAINT "SitePageVersion_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
