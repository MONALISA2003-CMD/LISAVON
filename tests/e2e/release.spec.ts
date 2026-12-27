import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const width of [320, 768, 1440]) {
  test("public pages fit at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/services", "/services/web-development", "/contact", "/academy", "/privacy"]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
      expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
    }
  });
}

test("keyboard navigation and form accessibility", async ({ page }) => {
  await page.goto("/contact");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Your name")).toBeFocused();
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(result.violations).toEqual([]);
});

test("canonical metadata and unknown routes", async ({ page, request }) => {
  await page.goto("/services/web-development");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/services\/web-development$/);
  const organization = await page.locator('script[type="application/ld+json"]').evaluate(element => JSON.parse(element.textContent || "{}"));
  expect(organization["@type"]).toBe("Organization");
  expect((await request.get("/services/no-such-service")).status()).toBe(404);
});
