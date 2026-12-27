import { z } from "zod";

export function eastAfricaDay(date: Date) {
  return new Date(date.getTime() + 3 * 3_600_000).toISOString().slice(0, 10);
}
export function weekOf(day: string) {
  const date = new Date(day + "T00:00:00Z");
  if (Number.isNaN(date.getTime())) return "";
  date.setUTCDate(date.getUTCDate() - (date.getUTCDay() + 6) % 7);
  return date.toISOString().slice(0, 10);
}
export function workingDaysBetween(start: Date, end: Date) {
  const cursor = new Date(eastAfricaDay(start) + "T00:00:00Z");
  const finish = new Date(eastAfricaDay(end) + "T00:00:00Z");
  let count = 0;
  while (cursor < finish) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    if (cursor.getUTCDay() !== 0 && cursor.getUTCDay() !== 6) count++;
  }
  return count;
}
export const dateOnly = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value => {
  const date = new Date(value + "T00:00:00Z");
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
});
export const reviewSchema = z.object({
  weekStart: dateOnly.refine(day => weekOf(day) === day, "Use a Monday."),
  clicks: z.number().int().min(0).max(2_147_483_647).nullable(),
  impressions: z.number().int().min(0).max(2_147_483_647).nullable(),
  observations: z.string().trim().min(1).max(2000)
}).strict();
export const paymentSchema = z.object({
  amount: z.string().regex(/^(?:0|[1-9]\d{0,15})(?:\.\d{1,2})?$/).refine(v => Number(v) > 0),
  currency: z.enum(["USD", "UGX", "EUR", "GBP"])
});
