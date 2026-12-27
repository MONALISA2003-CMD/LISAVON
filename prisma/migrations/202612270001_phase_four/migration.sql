ALTER TABLE "Submission"
  ADD COLUMN "country" TEXT,
  ADD COLUMN "budget" TEXT,
  ADD COLUMN "contactPreference" TEXT NOT NULL DEFAULT 'email',
  ADD COLUMN "noticeVersion" TEXT NOT NULL DEFAULT 'v1',
  ADD COLUMN "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

CREATE TABLE "RequestReceipt" (
  "key" UUID PRIMARY KEY,
  "payloadHash" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "submissionId" UUID UNIQUE REFERENCES "Submission"("id") ON DELETE SET NULL ON UPDATE CASCADE
);
CREATE INDEX "RequestReceipt_expiresAt_idx" ON "RequestReceipt"("expiresAt");
INSERT INTO "RequestReceipt" ("key", "payloadHash", "expiresAt", "submissionId")
  SELECT "requestKey", "payloadHash", "createdAt" + INTERVAL '24 hours', "id" FROM "Submission";

CREATE TABLE "StatusChange" (
  "id" UUID PRIMARY KEY,
  "submissionId" UUID NOT NULL REFERENCES "Submission"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  "previous" "SubmissionStatus" NOT NULL,
  "next" "SubmissionStatus" NOT NULL,
  "operator" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "StatusChange_submissionId_createdAt_idx" ON "StatusChange"("submissionId", "createdAt");

CREATE TABLE "OpsAlert" (
  "id" UUID PRIMARY KEY,
  "jobId" UUID NOT NULL UNIQUE,
  "category" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "acknowledgedAt" TIMESTAMP(3),
  "deliveredAt" TIMESTAMP(3),
  "nextDeliveryAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "deliveryAttempts" INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX "OpsAlert_acknowledgedAt_createdAt_idx" ON "OpsAlert"("acknowledgedAt", "createdAt");

CREATE TABLE "MetricEvent" (
  "id" UUID PRIMARY KEY,
  "name" TEXT NOT NULL,
  "subject" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "MetricEvent_createdAt_name_idx" ON "MetricEvent"("createdAt", "name");
