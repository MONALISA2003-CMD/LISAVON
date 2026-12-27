import { z } from "zod";

export const releaseCheckToken = z.string().uuid();
export const releaseCheckName = "LISAVON Release Check";
export const releaseCheckDescription = "LISAVON automated release verification. No client follow up is needed.";
export function releaseCheckEmail(token: string) {
  return "release-check+" + releaseCheckToken.parse(token) + "@example.com";
}
export function isReleaseCheck(input: { name: string; email: string; description?: string }) {
  const match = /^release-check\+([0-9a-f-]{36})@example\.com$/.exec(input.email);
  return input.name === releaseCheckName && input.description === releaseCheckDescription &&
    !!match && releaseCheckToken.safeParse(match[1]).success;
}
