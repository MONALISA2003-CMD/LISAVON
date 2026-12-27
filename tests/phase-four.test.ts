import { describe, expect, it } from "vitest";
import { metricSchema, pageSubject } from "../lib/measurement";
import { retryDecision } from "../lib/notification-policy";
import { inquirySchema } from "../lib/validation";

describe("phase four policies", () => {
  const inquiry = { name: "Amina K", email: "amina@example.com", service: "web-development", description: "We need a website for our company." };
  it("requires a valid international phone for WhatsApp", () => {
    expect(inquirySchema.safeParse({ ...inquiry, contactPreference: "whatsapp", phone: "0700123456" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...inquiry, contactPreference: "whatsapp", phone: "+256700123456" }).success).toBe(true);
    expect(inquirySchema.safeParse({ ...inquiry, budget: "arbitrary" }).success).toBe(false);
  });
  it("bounds retries and marks exhausted jobs", () => {
    expect(retryDecision(1, 0)).toEqual({ failed: false, nextAttemptAt: new Date(60_000) });
    expect(retryDecision(4, 0).nextAttemptAt).toEqual(new Date(120 * 60_000));
    expect(retryDecision(5, 0).failed).toBe(true);
  });
  it("only accepts known measurement subjects without query strings or form data", () => {
    const id = "550e8400-e29b-41d4-a716-446655440000";
    expect(pageSubject("/services/web-development")).toBe("/services/web-development");
    expect(pageSubject("/contact?email=a@example.com")).toBeNull();
    expect(metricSchema.safeParse({ id, name: "inquiry_success", subject: "web-development" }).success).toBe(true);
    expect(metricSchema.safeParse({ id, name: "inquiry_success", subject: "amina@example.com" }).success).toBe(false);
    expect(metricSchema.safeParse({ id, name: "page_view", subject: "/", email: "a@example.com" }).success).toBe(false);
  });
});
