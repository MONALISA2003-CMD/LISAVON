import { describe, expect, it } from "vitest";
import { campaignSchema, campaignIds, campaigns } from "../lib/campaigns";
import { dateOnly, eastAfricaDay, paymentSchema, reviewSchema, weekOf, workingDaysBetween } from "../lib/growth";
import { insights } from "../lib/insights";
import { metricSchema } from "../lib/measurement";

describe("growth policies", () => {
  it("only accepts named campaigns and published guides", () => {
    expect(campaignIds.every(id => campaigns[id].path.startsWith("/"))).toBe(true);
    expect(campaignSchema.safeParse("email@example.com").success).toBe(false);
    expect(metricSchema.safeParse({ id: "550e8400-e29b-41d4-a716-446655440000", name: "insight_view", subject: insights[0].slug }).success).toBe(true);
  });
  it("uses Kampala dates and excludes weekends from response targets", () => {
    expect(eastAfricaDay(new Date("2026-12-27T22:00:00Z"))).toBe("2026-12-28");
    expect(weekOf("2026-12-27")).toBe("2026-12-21");
    expect(workingDaysBetween(new Date("2026-12-25T09:00:00Z"), new Date("2026-12-29T09:00:00Z"))).toBe(2);
  });
  it("validates review dates and exact currency amounts", () => {
    expect(dateOnly.safeParse("2026-02-30").success).toBe(false);
    expect(reviewSchema.safeParse({ weekStart: "invalid", clicks: null, impressions: null, observations: "Review" }).success).toBe(false);
    expect(reviewSchema.safeParse({ weekStart: "2026-12-28", clicks: 10, impressions: 100, observations: "Review" }).success).toBe(true);
    expect(paymentSchema.safeParse({ amount: "12.50", currency: "USD" }).success).toBe(true);
    expect(paymentSchema.safeParse({ amount: "-1", currency: "USD" }).success).toBe(false);
  });
});
