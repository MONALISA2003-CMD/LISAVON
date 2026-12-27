ALTER TABLE "Submission" ADD COLUMN "campaign" TEXT;
CREATE INDEX "Submission_campaign_createdAt_idx" ON "Submission"("campaign", "createdAt");
CREATE TYPE "SalesActivityKind" AS ENUM ('DISCOVERY_HELD', 'SIGNED', 'PAYMENT_RECEIVED');
CREATE TABLE "SalesActivity" (
  "id" UUID PRIMARY KEY,
  "submissionId" UUID NOT NULL REFERENCES "Submission"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  "kind" "SalesActivityKind" NOT NULL,
  "occurredAt" TIMESTAMP(3) NOT NULL,
  "amount" DECIMAL(18,2),
  "currency" TEXT,
  "operator" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX "SalesActivity_submissionId_kind_occurredAt_key" ON "SalesActivity"("submissionId", "kind", "occurredAt");
CREATE INDEX "SalesActivity_occurredAt_kind_idx" ON "SalesActivity"("occurredAt", "kind");
CREATE TYPE "GrowthPriority" AS ENUM ('HIGH', 'MEDIUM', 'LOW');
CREATE TYPE "GrowthActionStatus" AS ENUM ('OPEN', 'ACTIVE', 'DONE', 'DROPPED');
CREATE TABLE "GrowthReview" (
  "weekStart" DATE PRIMARY KEY,
  "clicks" INTEGER,
  "impressions" INTEGER,
  "observations" TEXT NOT NULL,
  "operator" TEXT NOT NULL,
  "updatedAt" TIMESTAMP(3) NOT NULL
);
CREATE TABLE "GrowthAction" (
  "id" UUID PRIMARY KEY,
  "title" TEXT NOT NULL,
  "priority" "GrowthPriority" NOT NULL,
  "status" "GrowthActionStatus" NOT NULL DEFAULT 'OPEN',
  "dueDate" DATE NOT NULL,
  "operator" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);
CREATE INDEX "GrowthAction_status_dueDate_idx" ON "GrowthAction"("status", "dueDate");
