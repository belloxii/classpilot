CREATE TYPE "ContentType" AS ENUM ('CURRICULUM', 'LESSON_PLAN', 'SLIDE_OUTLINE', 'TEACHING_NOTES', 'ASSIGNMENT', 'QUIZ');

CREATE TABLE "StudioProject" (
  "id" TEXT NOT NULL,
  "organizationId" TEXT NOT NULL,
  "createdById" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "topic" TEXT NOT NULL,
  "audience" TEXT NOT NULL,
  "level" TEXT NOT NULL,
  "durationHours" INTEGER NOT NULL,
  "objectives" TEXT[],
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "StudioProject_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ContentVersion" (
  "id" TEXT NOT NULL,
  "projectId" TEXT NOT NULL,
  "createdById" TEXT NOT NULL,
  "version" INTEGER NOT NULL,
  "contentType" "ContentType" NOT NULL,
  "title" TEXT NOT NULL,
  "content" JSONB NOT NULL,
  "prompt" TEXT NOT NULL,
  "provider" TEXT NOT NULL,
  "model" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ContentVersion_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "StudioProject_organizationId_updatedAt_idx" ON "StudioProject"("organizationId", "updatedAt");
CREATE INDEX "StudioProject_createdById_createdAt_idx" ON "StudioProject"("createdById", "createdAt");
CREATE UNIQUE INDEX "ContentVersion_projectId_version_key" ON "ContentVersion"("projectId", "version");
CREATE INDEX "ContentVersion_projectId_createdAt_idx" ON "ContentVersion"("projectId", "createdAt");
CREATE INDEX "ContentVersion_createdById_createdAt_idx" ON "ContentVersion"("createdById", "createdAt");

ALTER TABLE "StudioProject" ADD CONSTRAINT "StudioProject_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "StudioProject" ADD CONSTRAINT "StudioProject_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ContentVersion" ADD CONSTRAINT "ContentVersion_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "StudioProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ContentVersion" ADD CONSTRAINT "ContentVersion_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
