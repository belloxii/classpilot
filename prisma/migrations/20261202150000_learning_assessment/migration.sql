CREATE TYPE "LearningStatus" AS ENUM ('DRAFT','PUBLISHED');
CREATE TYPE "SubmissionStatus" AS ENUM ('SUBMITTED','GRADED');
CREATE TABLE "LearningModule" (
"id" TEXT NOT NULL,"organizationId" TEXT NOT NULL,"eventId" TEXT NOT NULL,"title" TEXT NOT NULL,"description" TEXT,"sortOrder" INTEGER NOT NULL DEFAULT 0,"status" "LearningStatus" NOT NULL DEFAULT 'DRAFT',"releaseAt" TIMESTAMP(3),"sequentialAccess" BOOLEAN NOT NULL DEFAULT false,"createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updatedAt" TIMESTAMP(3) NOT NULL,
CONSTRAINT "LearningModule_pkey" PRIMARY KEY ("id"));
CREATE TABLE "Lesson" (
"id" TEXT NOT NULL,"moduleId" TEXT NOT NULL,"title" TEXT NOT NULL,"summary" TEXT,"content" TEXT NOT NULL,"resources" JSONB,"sortOrder" INTEGER NOT NULL DEFAULT 0,"status" "LearningStatus" NOT NULL DEFAULT 'DRAFT',"releaseAt" TIMESTAMP(3),"createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updatedAt" TIMESTAMP(3) NOT NULL,
CONSTRAINT "Lesson_pkey" PRIMARY KEY ("id"));
CREATE TABLE "LessonProgress" (
"id" TEXT NOT NULL,"registrationId" TEXT NOT NULL,"lessonId" TEXT NOT NULL,"completedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
CONSTRAINT "LessonProgress_pkey" PRIMARY KEY ("id"));
CREATE TABLE "Assignment" (
"id" TEXT NOT NULL,"lessonId" TEXT NOT NULL,"title" TEXT NOT NULL,"instructions" TEXT NOT NULL,"dueAt" TIMESTAMP(3),"maxScore" INTEGER NOT NULL DEFAULT 100,"createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updatedAt" TIMESTAMP(3) NOT NULL,
CONSTRAINT "Assignment_pkey" PRIMARY KEY ("id"));
CREATE TABLE "AssignmentSubmission" (
"id" TEXT NOT NULL,"assignmentId" TEXT NOT NULL,"registrationId" TEXT NOT NULL,"answer" TEXT NOT NULL,"status" "SubmissionStatus" NOT NULL DEFAULT 'SUBMITTED',"score" INTEGER,"feedback" TEXT,"submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"gradedAt" TIMESTAMP(3),"gradedById" TEXT,
CONSTRAINT "AssignmentSubmission_pkey" PRIMARY KEY ("id"));
CREATE TABLE "Quiz" (
"id" TEXT NOT NULL,"lessonId" TEXT NOT NULL,"title" TEXT NOT NULL,"description" TEXT,"questions" JSONB NOT NULL,"passMark" INTEGER NOT NULL DEFAULT 70,"maxAttempts" INTEGER NOT NULL DEFAULT 3,"createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"updatedAt" TIMESTAMP(3) NOT NULL,
CONSTRAINT "Quiz_pkey" PRIMARY KEY ("id"));
CREATE TABLE "QuizAttempt" (
"id" TEXT NOT NULL,"quizId" TEXT NOT NULL,"registrationId" TEXT NOT NULL,"answers" JSONB NOT NULL,"score" INTEGER NOT NULL,"maxScore" INTEGER NOT NULL,"passed" BOOLEAN NOT NULL,"submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
CONSTRAINT "QuizAttempt_pkey" PRIMARY KEY ("id"));
CREATE TABLE "LearnerAccessToken" (
"id" TEXT NOT NULL,"registrationId" TEXT NOT NULL,"tokenHash" TEXT NOT NULL,"expiresAt" TIMESTAMP(3) NOT NULL,"createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
CONSTRAINT "LearnerAccessToken_pkey" PRIMARY KEY ("id"));
CREATE TABLE "LearnerSession" (
"id" TEXT NOT NULL,"registrationId" TEXT NOT NULL,"tokenHash" TEXT NOT NULL,"expiresAt" TIMESTAMP(3) NOT NULL,"createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
CONSTRAINT "LearnerSession_pkey" PRIMARY KEY ("id"));
CREATE UNIQUE INDEX "LessonProgress_registrationId_lessonId_key" ON "LessonProgress"("registrationId","lessonId");
CREATE INDEX "LessonProgress_registrationId_completedAt_idx" ON "LessonProgress"("registrationId","completedAt");
CREATE INDEX "LearningModule_organizationId_eventId_status_sortOrder_idx" ON "LearningModule"("organizationId","eventId","status","sortOrder");
CREATE INDEX "Lesson_moduleId_status_sortOrder_idx" ON "Lesson"("moduleId","status","sortOrder");
CREATE INDEX "Assignment_lessonId_dueAt_idx" ON "Assignment"("lessonId","dueAt");
CREATE UNIQUE INDEX "AssignmentSubmission_assignmentId_registrationId_key" ON "AssignmentSubmission"("assignmentId","registrationId");
CREATE INDEX "AssignmentSubmission_assignmentId_status_submittedAt_idx" ON "AssignmentSubmission"("assignmentId","status","submittedAt");
CREATE INDEX "Quiz_lessonId_idx" ON "Quiz"("lessonId");
CREATE INDEX "QuizAttempt_quizId_registrationId_submittedAt_idx" ON "QuizAttempt"("quizId","registrationId","submittedAt");
CREATE UNIQUE INDEX "LearnerAccessToken_tokenHash_key" ON "LearnerAccessToken"("tokenHash");
CREATE INDEX "LearnerAccessToken_registrationId_expiresAt_idx" ON "LearnerAccessToken"("registrationId","expiresAt");
CREATE UNIQUE INDEX "LearnerSession_tokenHash_key" ON "LearnerSession"("tokenHash");
CREATE INDEX "LearnerSession_registrationId_expiresAt_idx" ON "LearnerSession"("registrationId","expiresAt");
ALTER TABLE "LearningModule" ADD CONSTRAINT "LearningModule_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LearningModule" ADD CONSTRAINT "LearningModule_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Lesson" ADD CONSTRAINT "Lesson_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "LearningModule"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LessonProgress" ADD CONSTRAINT "LessonProgress_registrationId_fkey" FOREIGN KEY ("registrationId") REFERENCES "Registration"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LessonProgress" ADD CONSTRAINT "LessonProgress_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Assignment" ADD CONSTRAINT "Assignment_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "AssignmentSubmission" ADD CONSTRAINT "AssignmentSubmission_assignmentId_fkey" FOREIGN KEY ("assignmentId") REFERENCES "Assignment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "AssignmentSubmission" ADD CONSTRAINT "AssignmentSubmission_registrationId_fkey" FOREIGN KEY ("registrationId") REFERENCES "Registration"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Quiz" ADD CONSTRAINT "Quiz_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "QuizAttempt" ADD CONSTRAINT "QuizAttempt_quizId_fkey" FOREIGN KEY ("quizId") REFERENCES "Quiz"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "QuizAttempt" ADD CONSTRAINT "QuizAttempt_registrationId_fkey" FOREIGN KEY ("registrationId") REFERENCES "Registration"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LearnerAccessToken" ADD CONSTRAINT "LearnerAccessToken_registrationId_fkey" FOREIGN KEY ("registrationId") REFERENCES "Registration"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LearnerSession" ADD CONSTRAINT "LearnerSession_registrationId_fkey" FOREIGN KEY ("registrationId") REFERENCES "Registration"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Event" ADD COLUMN "aiAssistantEnabled" BOOLEAN NOT NULL DEFAULT true;
