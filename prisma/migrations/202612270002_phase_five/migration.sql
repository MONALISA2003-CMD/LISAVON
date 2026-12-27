ALTER TABLE "Submission" ADD COLUMN "isSynthetic" BOOLEAN NOT NULL DEFAULT false;
CREATE INDEX "Submission_isSynthetic_createdAt_idx" ON "Submission"("isSynthetic", "createdAt");
