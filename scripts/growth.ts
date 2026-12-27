import { readFile } from "node:fs/promises";
import { Prisma, SalesActivityKind, GrowthPriority, GrowthActionStatus } from "@prisma/client";
import { z } from "zod";
import { db } from "../lib/db";
import { dateOnly, eastAfricaDay, paymentSchema, reviewSchema, weekOf, workingDaysBetween } from "../lib/growth";
import { campaignIds, campaigns } from "../lib/campaigns";

const [command = "help", ...args] = process.argv.slice(2);
const uuid = z.string().uuid();
function operator() {
  const name = process.env.LEAD_OPERATOR?.trim();
  if (!name || name.length > 100) throw new Error("operator_required");
  return name;
}
function print(value: unknown) { console.log(JSON.stringify(value, null, 2)); }
async function report() {
  const days = z.coerce.number().int().min(1).max(90).parse(args[0] || 30);
  const end = new Date(), start = new Date(end.getTime() - days * 86_400_000);
  const [leads, activities, events, reviews, actions, newLeads] = await Promise.all([
    db.submission.findMany({ where: { isSynthetic: false, createdAt: { gte: start, lte: end }, status: { not: "SPAM" } },
      select: { kind: true, status: true, campaign: true, createdAt: true, changes: { select: { next: true } } } }),
    db.salesActivity.findMany({ where: { occurredAt: { gte: start, lte: end }, submission: { isSynthetic: false, status: { not: "SPAM" } } },
      select: { kind: true, amount: true, currency: true, submissionId: true } }),
    db.metricEvent.groupBy({ by: ["name"], where: { createdAt: { gte: start, lte: end } }, _count: { _all: true } }),
    db.growthReview.findMany({ where: { weekStart: { gte: new Date(weekOf(eastAfricaDay(start)) + "T00:00:00Z"),
      lte: new Date(weekOf(eastAfricaDay(end)) + "T00:00:00Z") } }, orderBy: { weekStart: "asc" } }),
    db.growthAction.groupBy({ by: ["status"], _count: { _all: true } }),
    db.submission.findMany({ where: { isSynthetic: false, kind: "INQUIRY", status: "NEW" }, select: { createdAt: true } })
  ]);
  const weeks: Record<string, { inquiries: number; qualified: number; academy: number }> = {};
  const sources: Record<string, { inquiries: number; qualified: number; academy: number }> = {};
  for (const lead of leads) {
    const week = weekOf(eastAfricaDay(lead.createdAt));
    const source = lead.campaign || "unattributed";
    const qualified = lead.kind === "INQUIRY" && (lead.status === "QUALIFIED" || lead.changes.some(c => c.next === "QUALIFIED"));
    for (const bucket of [weeks[week] ??= { inquiries: 0, qualified: 0, academy: 0 },
      sources[source] ??= { inquiries: 0, qualified: 0, academy: 0 }]) {
      if (lead.kind === "INQUIRY") { bucket.inquiries++; if (qualified) bucket.qualified++; }
      else bucket.academy++;
    }
  }
  const revenue: Record<string, Prisma.Decimal> = {};
  for (const activity of activities) if (activity.kind === "PAYMENT_RECEIVED" && activity.amount && activity.currency) {
    revenue[activity.currency] = (revenue[activity.currency] || new Prisma.Decimal(0)).plus(activity.amount);
  }
  const counts = Object.values(weeks).reduce((a, b) => ({ inquiries: a.inquiries + b.inquiries, qualified: a.qualified + b.qualified, academy: a.academy + b.academy }), { inquiries: 0, qualified: 0, academy: 0 });
  const metric = Object.fromEntries(events.map(e => [e.name, e._count._all]));
  print({ period: { start: start.toISOString(), end: end.toISOString(), timeZone: "Africa/Kampala" },
    accepted: counts, qualifiedRate: counts.inquiries ? counts.qualified / counts.inquiries : null,
    weeklyCohorts: weeks, campaignCohorts: sources,
    sales: { discoverySessionsHeld: activities.filter(a => a.kind === "DISCOVERY_HELD").length,
      signedEngagements: new Set(activities.filter(a => a.kind === "SIGNED").map(a => a.submissionId)).size,
      collectedByCurrency: Object.fromEntries(Object.entries(revenue).map(([currency, amount]) => [currency, amount.toFixed(2)])) },
    followUp: { newInquiries: newLeads.length, dueAfterTwoWeekdays: newLeads.filter(l => workingDaysBetween(l.createdAt, end) >= 2).length },
    consentedEvents: metric, approximateEventCompletion: metric.inquiry_start ? (metric.inquiry_success || 0) / metric.inquiry_start : null,
    searchReviews: reviews.map(r => ({ weekStart: r.weekStart.toISOString().slice(0, 10), clicks: r.clicks, impressions: r.impressions,
      ctr: r.impressions && r.clicks !== null ? r.clicks / r.impressions : null, observations: r.observations })),
    actionCounts: actions,
    caveats: ["Qualification is based on recorded status history for the accepted cohort.", "Campaign attribution requires separate consent and is incomplete.", "Events are counts, not unique visitors. Analytics retention is 30 days.", "Revenue is recorded payments by currency. No exchange rate is assumed.", "Weekdays exclude weekends only. Search reviews are entered manually."] });
}
async function main() {
  switch (command) {
    case "report": return report();
    case "links": {
      const base = new URL(process.env.SITE_URL || "");
      if (base.protocol !== "https:" || base.pathname !== "/" || base.search || base.hash || base.username || base.password)
        throw new Error("invalid_origin");
      return print(campaignIds.map(id => {
        const url = new URL(campaigns[id].path, base);
        url.searchParams.set("campaign", id);
        return { id, label: campaigns[id].label, url: url.href };
      }));
    }
    case "record": {
      const who = operator(), leadId = uuid.parse(args[0]), kind = z.nativeEnum(SalesActivityKind).parse(args[1]);
      const at = z.iso.datetime({ offset: true }).parse(args[2]), occurredAt = new Date(at);
      if (occurredAt.getTime() > Date.now()) throw new Error("future_activity");
      const payment = kind === "PAYMENT_RECEIVED" ? paymentSchema.parse({ amount: args[3], currency: args[4] }) : null;
      if (!payment && args.length > 3) throw new Error("unexpected_amount");
      const row = await db.$transaction(async tx => {
        const [lead] = await tx.$queryRaw<{ id: string; kind: string; isSynthetic: boolean; status: string; createdAt: Date }[]> `
          SELECT id, kind, "isSynthetic", status, "createdAt" FROM "Submission" WHERE id = ${leadId}::uuid FOR UPDATE
        `;
        if (!lead || lead.isSynthetic || lead.kind !== "INQUIRY" || lead.status === "SPAM") throw new Error("invalid_lead");
        if (occurredAt < lead.createdAt) throw new Error("activity_before_inquiry");
        if (kind === "SIGNED" && await tx.salesActivity.count({ where: { submissionId: leadId, kind } })) throw new Error("already_signed");
        return tx.salesActivity.create({ data: { submissionId: leadId, kind, occurredAt,
          amount: payment ? new Prisma.Decimal(payment.amount) : undefined, currency: payment?.currency, operator: who } });
      });
      return print({ id: row.id, kind: row.kind });
    }
    case "review": {
      const who = operator();
      const data = reviewSchema.parse(JSON.parse(await readFile(z.string().min(1).parse(args[0]), "utf8")));
      const weekStart = new Date(data.weekStart + "T00:00:00Z");
      await db.growthReview.upsert({ where: { weekStart }, create: { ...data, weekStart, operator: who },
        update: { clicks: data.clicks, impressions: data.impressions, observations: data.observations, operator: who } });
      return print({ savedWeek: data.weekStart });
    }
    case "actions": return print(await db.growthAction.findMany({ orderBy: [{ dueDate: "asc" }, { createdAt: "asc" }] }));
    case "add": {
      const who = operator(), title = z.string().trim().min(3).max(200).parse(args[0]);
      const priority = z.nativeEnum(GrowthPriority).parse(args[1]), dueDate = new Date(dateOnly.parse(args[2]) + "T00:00:00Z");
      return print(await db.growthAction.create({ data: { title, priority, dueDate, operator: who } }));
    }
    case "action": {
      const who = operator(), id = uuid.parse(args[0]), status = z.nativeEnum(GrowthActionStatus).parse(args[1]);
      return print(await db.growthAction.update({ where: { id }, data: { status, operator: who } }));
    }
    default: return print({ commands: ["report [days]", "links", "record LEAD_ID DISCOVERY_HELD|SIGNED|PAYMENT_RECEIVED ISO_TIME [AMOUNT CURRENCY]",
      "review FILE.json", "actions", "add TITLE HIGH|MEDIUM|LOW YYYY-MM-DD", "action ID OPEN|ACTIVE|DONE|DROPPED"] });
  }
}
main().catch(() => { console.error("Growth operation failed. Check arguments, operator configuration and database access."); process.exitCode = 1; })
  .finally(() => db.$disconnect());
