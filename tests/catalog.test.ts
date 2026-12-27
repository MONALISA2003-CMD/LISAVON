import { describe, expect, it } from "vitest";
import { services, tracks, examples, groups } from "../lib/catalog";
import { academySchema, inquirySchema, requestKeySchema } from "../lib/validation";

describe("catalog", () => {
  it("has unique route slugs and valid groups", () => {
    for (const entries of [services, tracks, examples]) {
      expect(new Set(entries.map(e => e.slug)).size).toBe(entries.length);
      expect(entries.every(e => /^[a-z0-9-]+$/.test(e.slug))).toBe(true);
    }
    expect(services.every(s => groups.includes(s.group))).toBe(true);
    expect(examples.every(e => services.some(s => s.slug === e.service))).toBe(true);
  });
});
describe("submission validation", () => {
  const inquiry = { name: "Amina K", email: "amina@example.com", service: "web-development", description: "We need a website for our company." };
  it("accepts valid requests and trims input", () => {
    expect(inquirySchema.parse({ ...inquiry, name: "  Amina K  " }).name).toBe("Amina K");
    expect(academySchema.safeParse({ name: "Amina K", email: "amina@example.com", service: "ai" }).success).toBe(true);
  });
  it("rejects unknown fields, services and invalid contact details", () => {
    expect(inquirySchema.safeParse({ ...inquiry, admin: true }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...inquiry, service: "unknown" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...inquiry, email: "invalid", description: "short" }).success).toBe(false);
    expect(academySchema.safeParse({ name: "Amina", email: "amina@example.com", service: "unknown" }).success).toBe(false);
  });
  it("requires UUID idempotency keys", () => {
    expect(requestKeySchema.safeParse("not-a-key").success).toBe(false);
    expect(requestKeySchema.safeParse("550e8400-e29b-41d4-a716-446655440000").success).toBe(true);
  });
});
