import { test, expect } from "@playwright/test";

for (const slug of ["ai-automation", "rag-assistants", "ai-assistants", "web-development", "mobile-apps", "business-systems", "api-development", "seo", "social-media", "paid-search"]) {
  test(slug + " artwork renders with scoped styles and pause controls", async ({ page }) => {
    await page.goto("/services/" + slug);
    const frame = page.locator(".artwork-frame").first();
    await expect(frame.locator("svg.artwork-svg, .interactive-study")).toBeVisible();
    await expect(frame.getByRole("link", { name: /Open visual/ })).toHaveAttribute("href", /\/visuals\/.*\.svg$/);
    await frame.getByRole("button", { name: "Pause motion" }).click();
    await expect(frame.getByRole("button", { name: "Resume motion" })).toHaveAttribute("aria-pressed", "true");
    const ids = await frame.locator("svg [id]").evaluateAll(nodes => nodes.map(node => node.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
}

test("all thirteen standalone studies are served", async ({ request }) => {
  const files = ["01-connected-workflow", "02-knowledge-workspace", "03-helpful-conversation", "04-product-studio", "05-website-collection", "06-cab-booking", "07-operations-workspace", "08-connected-applications", "09-customer-journey", "10-search-discovery", "11-social-campaign", "12-campaign-performance", "13-campaign-measurement"];
  for (const file of files) {
    const response = await request.get("/visuals/" + file + ".svg");
    expect(response.ok()).toBeTruthy();
    expect(await response.text()).toContain("<svg");
  }
});

test("interactive studies change their selected content", async ({ page }) => {
  for (const [slug, choice, text] of [
    ["web-development", "Fashion commerce", "Maison Edit"],
    ["mobile-apps", "Track trip", "Driver on the way"],
    ["social-media", "LinkedIn", "Our kitchen team"],
  ]) {
    await page.goto("/services/" + slug);
    const study = page.locator(".interactive-study");
    await study.getByRole("button", { name: choice }).click();
    await expect(study.getByRole("button", { name: choice })).toHaveAttribute("aria-pressed", "true");
    await expect(study.getByText(text, { exact: false }).first()).toBeVisible();
  }
  await page.goto("/services/paid-search");
  await expect(page.locator(".artwork-frame")).toHaveCount(2);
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
