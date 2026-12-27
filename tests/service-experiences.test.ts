import { describe, expect, it } from "vitest";
import { services } from "../lib/catalog";
import { experiences } from "../lib/service-experiences";

describe("service experiences", () => {
  it("covers every service with complete scenarios and buyer guidance", () => {
    expect(Object.keys(experiences).sort()).toEqual(services.map(s => s.slug).sort());
    for (const service of services) {
      const experience = experiences[service.slug];
      expect(experience.headline.length).toBeGreaterThan(10);
      expect(experience.applications.length).toBeGreaterThanOrEqual(3);
      expect(experience.answer.length).toBeGreaterThan(20);
      for (const scenario of experience.scenarios) {
        expect(scenario.steps).toHaveLength(3);
        expect(new Set(scenario.steps.map(step => step.label)).size).toBe(3);
      }
    }
  });
});
