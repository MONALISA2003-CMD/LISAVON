import { describe, expect, it } from "vitest";
import { isReleaseCheck, releaseCheckDescription, releaseCheckEmail, releaseCheckName } from "../lib/release-check";

describe("release check classification", () => {
  const email = releaseCheckEmail("550e8400-e29b-41d4-a716-446655440000");
  const input = { name: releaseCheckName, email, description: releaseCheckDescription };
  it("recognizes only the complete reserved marker", () => {
    expect(isReleaseCheck(input)).toBe(true);
    expect(isReleaseCheck({ ...input, email: "client@example.com" })).toBe(false);
    expect(isReleaseCheck({ ...input, description: "A real project inquiry." })).toBe(false);
    expect(isReleaseCheck({ ...input, name: "Client" })).toBe(false);
    expect(isReleaseCheck({ ...input, email: email.replace("example.com", "example.org") })).toBe(false);
  });
});
