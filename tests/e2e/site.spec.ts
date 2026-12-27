import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("navigation and service detail", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Services" }).click();
  await page.getByRole("link", { name: /Explore service/ }).first().click();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("link", { name: /Start a Project/ }).last().click();
  await expect(page.getByLabel("Your name")).toBeVisible();
});
test("mobile menu and accessibility", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: /Menu/ }).click();
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: /Menu/ })).toBeFocused();
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(results.violations).toEqual([]);
});
test("inquiry handles server errors", async ({ page }) => {
  await page.route("**/api/inquiries", route => route.fulfill({ status: 503, json: { error: "Please try again." } }));
  await page.goto("/contact");
  await page.getByLabel("Your name").fill("Amina K");
  await page.getByLabel("Email address").fill("amina@example.com");
  await page.getByLabel("Service", { exact: true }).selectOption("web-development");
  await page.getByLabel("Tell us about your project").fill("We need a website for our company.");
  await page.getByRole("button", { name: /Send inquiry/ }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Please try again." })).toBeVisible();
  await expect(page.getByLabel("Tell us about your project")).toHaveValue("We need a website for our company.");
});
test("privacy choices control optional measurement", async ({ page }) => {
  const events: string[] = [];
  await page.route("**/api/measure", async route => {
    events.push(route.request().postDataJSON().name);
    await route.fulfill({ status: 204 });
  });
  await page.goto("/");
  expect(events).toEqual([]);
  await page.getByRole("button", { name: "Privacy choices" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Allow measurement" }).click();
  await expect.poll(() => events.length).toBeGreaterThan(0);
  await page.getByRole("button", { name: "Privacy choices" }).click();
  await page.getByRole("button", { name: "Keep it off" }).click();
  await expect(page.getByRole("dialog")).not.toBeVisible();
});
test("academy confirms interest without enrolling the visitor", async ({ page }) => {
  await page.route("**/api/academy-interest", route => route.fulfill({ status: 201, json: { accepted: true } }));
  await page.goto("/academy/ai");
  await page.getByLabel("Your name").fill("Amina K");
  await page.getByLabel("Email address").fill("amina@example.com");
  await page.getByRole("button", { name: /Register interest/ }).click();
  await expect(page.getByRole("status")).toContainText("Your learning interest has been saved");
});
