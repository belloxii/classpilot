CREATE TYPE "GrowthObjective" AS ENUM ('GROW_WHATSAPP_COMMUNITY', 'SELL_PRODUCT_SERVICE', 'CREATE_AWARENESS', 'GENERATE_LEADS', 'HOST_TRAINING', 'BUILD_COMMUNITY');
CREATE TYPE "GrowthProjectStatus" AS ENUM ('DRAFT', 'ACTIVE', 'PAUSED', 'COMPLETED', 'ARCHIVED');

CREATE TABLE "GrowthProject" (
  "id" TEXT NOT NULL,
  "organizationId" TEXT NOT NULL,
  "createdById" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT,
  "primaryObjective" "GrowthObjective" NOT NULL,
  "secondaryObjectives" "GrowthObjective"[] DEFAULT ARRAY[]::"GrowthObjective"[],
  "audience" TEXT NOT NULL,
  "offer" TEXT,
  "successMetric" TEXT NOT NULL,
  "targetValue" INTEGER,
  "targetDate" TIMESTAMP(3),
  "status" "GrowthProjectStatus" NOT NULL DEFAULT 'DRAFT',
  "strategy" JSONB,
  "strategyGeneratedAt" TIMESTAMP(3),
  "strategyProvider" TEXT,
  "strategyModel" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "GrowthProject_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "GrowthProject_organizationId_status_updatedAt_idx" ON "GrowthProject"("organizationId", "status", "updatedAt");
CREATE INDEX "GrowthProject_createdById_createdAt_idx" ON "GrowthProject"("createdById", "createdAt");

ALTER TABLE "GrowthProject" ADD CONSTRAINT "GrowthProject_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "GrowthProject" ADD CONSTRAINT "GrowthProject_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
