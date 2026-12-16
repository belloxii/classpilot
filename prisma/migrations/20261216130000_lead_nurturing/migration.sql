CREATE TYPE "NurtureSequenceStatus" AS ENUM ('DRAFT', 'ACTIVE', 'PAUSED', 'ARCHIVED');
CREATE TYPE "NurtureEnrollmentStatus" AS ENUM ('ACTIVE', 'PAUSED', 'COMPLETED', 'UNSUBSCRIBED', 'FAILED');
CREATE TYPE "FollowUpTaskStatus" AS ENUM ('OPEN', 'COMPLETED', 'CANCELLED');

CREATE TABLE "NurtureSequence" (
  "id" TEXT NOT NULL,
  "organizationId" TEXT NOT NULL,
  "growthProjectId" TEXT NOT NULL,
  "createdById" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT,
  "status" "NurtureSequenceStatus" NOT NULL DEFAULT 'DRAFT',
  "steps" JSONB NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "NurtureSequence_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "NurtureEnrollment" (
  "id" TEXT NOT NULL,
  "organizationId" TEXT NOT NULL,
  "sequenceId" TEXT NOT NULL,
  "leadId" TEXT NOT NULL,
  "status" "NurtureEnrollmentStatus" NOT NULL DEFAULT 'ACTIVE',
  "currentStep" INTEGER NOT NULL DEFAULT 0,
  "nextRunAt" TIMESTAMP(3),
  "lastRunAt" TIMESTAMP(3),
  "completedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "NurtureEnrollment_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "FollowUpTask" (
  "id" TEXT NOT NULL,
  "organizationId" TEXT NOT NULL,
  "leadId" TEXT NOT NULL,
  "createdById" TEXT NOT NULL,
  "assignedToId" TEXT,
  "title" TEXT NOT NULL,
  "notes" TEXT,
  "dueAt" TIMESTAMP(3),
  "status" "FollowUpTaskStatus" NOT NULL DEFAULT 'OPEN',
  "completedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "FollowUpTask_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "NurtureSequence_organizationId_growthProjectId_status_idx" ON "NurtureSequence"("organizationId", "growthProjectId", "status");
CREATE UNIQUE INDEX "NurtureEnrollment_sequenceId_leadId_key" ON "NurtureEnrollment"("sequenceId", "leadId");
CREATE INDEX "NurtureEnrollment_organizationId_status_nextRunAt_idx" ON "NurtureEnrollment"("organizationId", "status", "nextRunAt");
CREATE INDEX "NurtureEnrollment_leadId_status_idx" ON "NurtureEnrollment"("leadId", "status");
CREATE INDEX "FollowUpTask_organizationId_status_dueAt_idx" ON "FollowUpTask"("organizationId", "status", "dueAt");
CREATE INDEX "FollowUpTask_leadId_status_idx" ON "FollowUpTask"("leadId", "status");
ALTER TABLE "NurtureSequence" ADD CONSTRAINT "NurtureSequence_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "NurtureSequence" ADD CONSTRAINT "NurtureSequence_growthProjectId_fkey" FOREIGN KEY ("growthProjectId") REFERENCES "GrowthProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "NurtureSequence" ADD CONSTRAINT "NurtureSequence_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "NurtureEnrollment" ADD CONSTRAINT "NurtureEnrollment_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "NurtureEnrollment" ADD CONSTRAINT "NurtureEnrollment_sequenceId_fkey" FOREIGN KEY ("sequenceId") REFERENCES "NurtureSequence"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "NurtureEnrollment" ADD CONSTRAINT "NurtureEnrollment_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "FollowUpTask" ADD CONSTRAINT "FollowUpTask_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "FollowUpTask" ADD CONSTRAINT "FollowUpTask_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "FollowUpTask" ADD CONSTRAINT "FollowUpTask_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "FollowUpTask" ADD CONSTRAINT "FollowUpTask_assignedToId_fkey" FOREIGN KEY ("assignedToId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
