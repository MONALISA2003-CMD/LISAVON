import { describe, expect, it } from "vitest";
import { services } from "../lib/catalog";
import { serviceGuides } from "../lib/service-guide";

describe("service guides", () => {
  it("covers every service with practical guidance and unique microservices", () => {
    expect(Object.keys(serviceGuides).sort()).toEqual(services.map(s => s.slug).sort());
    for (const guide of Object.values(serviceGuides)) {
      expect([guide.definition, guide.why, guide.when, guide.trust, guide.client].every(Boolean)).toBe(true);
      expect(guide.how.length).toBeGreaterThanOrEqual(3);
      expect(guide.microservices.length).toBeGreaterThanOrEqual(5);
      expect(new Set(guide.microservices.map(item => item.name)).size).toBe(guide.microservices.length);
    }
  });
});
