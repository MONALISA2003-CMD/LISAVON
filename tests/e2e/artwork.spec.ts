import { test, expect } from "@playwright/test";

test("service artwork renders with scoped styles and pause controls", async ({ page }) => {
  for (const slug of ["ai-automation", "rag-assistants", "ai-assistants", "web-development", "mobile-apps", "business-systems", "api-development"]) {
    await page.goto("/services/" + slug);
    const frame = page.locator(".artwork-frame");
    await expect(frame.locator("svg.artwork-svg")).toBeVisible();
    await expect(frame.getByRole("link", { name: /Open visual/ })).toHaveAttribute("href", /\/visuals\/.*\.svg$/);
    await frame.getByRole("button", { name: "Pause motion" }).click();
    await expect(frame.getByRole("button", { name: "Resume motion" })).toHaveAttribute("aria-pressed", "true");
    const ids = await frame.locator("svg [id]").evaluateAll(nodes => nodes.map(node => node.id));
    expect(new Set(ids).size).toBe(ids.length);
  }
});

test("software study appears in the homepage explorer", async ({ page }) => {
  await page.goto("/");
  await page.locator(".capability-explorer").getByRole("button", { name: /Software Engineering/ }).click();
  await expect(page.locator(".artwork-frame").getByText(/The digital product studio/)).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".artwork-toggle")).toBeHidden();
});

test("embedded conversation animation can be paused", async ({ page }) => {
  await page.goto("/services/ai-assistants");
  const frame = page.locator(".artwork-frame");
  const reply = frame.locator(".reveal-reply");
  await expect.poll(() => reply.evaluate(el => getComputedStyle(el).animationName)).toBe("study-03-appear");
  await frame.getByRole("button", { name: "Pause motion" }).click();
  await expect.poll(() => reply.evaluate(el => getComputedStyle(el).animationPlayState)).toBe("paused");
});
