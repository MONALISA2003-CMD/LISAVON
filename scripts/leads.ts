import { Prisma, SubmissionStatus } from "@prisma/client";
import { z } from "zod";
import { db } from "../lib/db";
import { releaseCheckEmail } from "../lib/release-check";

const [command = "help", ...args] = process.argv.slice(2);
const uuid = z.string().uuid();
function id(value?: string) { return uuid.parse(value); }
function operator() {
  const value = process.env.LEAD_OPERATOR?.trim();
  if (!value || value.length > 100) throw new Error("Set LEAD_OPERATOR to your operator name.");
  return value;
}
function print(value: unknown) { console.log(JSON.stringify(value, null, 2)); }
async function main() {
  switch (command) {
    case "list":
      return print(await db.submission.findMany({ where: { isSynthetic: false }, take: 100, orderBy: { createdAt: "desc" },
        select: { id: true, kind: true, service: true, status: true, createdAt: true } }));
    case "show":
      operator();
      return print(await db.submission.findUnique({ where: { id: id(args[0]) }, include: { notification: true, changes: true } }));
    case "status": {
      const who = operator(), leadId = id(args[0]), next = z.nativeEnum(SubmissionStatus).parse(args[1]);
      const result = await db.$transaction(async tx => {
        const [row] = await tx.$queryRaw<{ status: SubmissionStatus }[]> `
          SELECT status FROM "Submission" WHERE id = ${leadId}::uuid FOR UPDATE
        `;
        if (!row) throw new Error("Lead not found.");
        if (row.status === next) return { changed: false };
        await tx.submission.update({ where: { id: leadId }, data: { status: next } });
        await tx.statusChange.create({ data: { submissionId: leadId, previous: row.status, next, operator: who } });
        return { changed: true };
      });
      return print(result);
    }
    case "alerts":
      return print(await db.opsAlert.findMany({ where: { acknowledgedAt: null }, orderBy: { createdAt: "asc" }, take: 100 }));
    case "ack": {
      operator();
      return print(await db.opsAlert.update({ where: { id: id(args[0]) }, data: { acknowledgedAt: new Date() } }));
    }
    case "retry": {
      operator();
      const jobId = id(args[0]);
      const result = await db.$transaction(async tx => {
        const changed = await tx.notificationJob.updateMany({ where: { id: jobId, status: "FAILED" },
          data: { status: "PENDING", attempts: 0, nextAttemptAt: new Date(), leaseUntil: null, errorCode: null } });
        if (changed.count) await tx.opsAlert.updateMany({ where: { jobId }, data: { acknowledgedAt: new Date() } });
        return changed;
      });
      return print(result);
    }
    case "metrics":
      return print(await db.metricEvent.groupBy({ by: ["name", "subject"], _count: { _all: true }, orderBy: { name: "asc" } }));
    case "release-check": {
      operator();
      const email = releaseCheckEmail(id(args[0]));
      const where = { isSynthetic: true, email };
      if (args[1] === "--confirm") return print(await db.submission.deleteMany({ where }));
      return print(await db.submission.findMany({ where, select: { id: true, createdAt: true, notification: { select: { status: true } } } }));
    }
    case "health": {
      const [jobs, alerts, oldest] = await Promise.all([
        db.notificationJob.groupBy({ by: ["status"], _count: { _all: true } }),
        db.opsAlert.count({ where: { acknowledgedAt: null } }),
        db.notificationJob.findFirst({ where: { status: { in: ["PENDING", "PROCESSING"] } },
          orderBy: { createdAt: "asc" }, select: { createdAt: true } })
      ]);
      return print({ jobs, unacknowledgedAlerts: alerts, oldestUnsentAt: oldest?.createdAt || null });
    }
    case "retention": {
      const days = z.coerce.number().int().min(1).max(3650).parse(process.env.LEAD_RETENTION_DAYS);
      const cutoff = new Date(Date.now() - days * 86_400_000);
      const where: Prisma.SubmissionWhereInput = { isSynthetic: false, createdAt: { lt: cutoff },
        status: { in: ["WON", "LOST", "SPAM"] }, activities: { none: {} } };
      const count = await db.submission.count({ where });
      if (args[0] !== "--confirm") return print({ cutoff, eligible: count, deleted: 0 });
      operator();
      return print({ cutoff, ...await db.submission.deleteMany({ where }) });
    }
    default:
      return print({ commands: ["list", "show ID", "status ID NEW|CONTACTED|QUALIFIED|WON|LOST|SPAM", "alerts", "ack ALERT_ID", "retry JOB_ID", "health", "metrics", "release-check TOKEN [--confirm]", "retention [--confirm]"] });
  }
}
main().catch(error => {
  // Database error details can contain connection information.
  console.error(error instanceof z.ZodError ? "Invalid arguments or configuration." :
    error instanceof Error && ["Set LEAD_OPERATOR to your operator name.", "Lead not found."].includes(error.message)
      ? error.message : "Operation failed. Check database access and arguments.");
  process.exitCode = 1;
}).finally(() => db.$disconnect());
