import { test, expect } from "@playwright/test";

test("guides link to the matching service inquiry", async ({ page }) => {
  await page.goto("/insights/automation-readiness");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("automation");
  await page.getByRole("link", { name: /Talk to LISAVON/ }).click();
  await expect(page.getByLabel("Service", { exact: true })).toHaveValue("ai-automation");
});

test("campaign attribution requires separate permission and can be revoked", async ({ page }) => {
  const bodies: Record<string, unknown>[] = [];
  await page.route("**/api/inquiries", async route => {
    bodies.push(route.request().postDataJSON());
    await route.fulfill({ status: 201, json: { accepted: true } });
  });
  await page.goto("/contact?campaign=uganda-web&untrusted=private");
  await page.getByRole("button", { name: "Privacy choices" }).click();
  await page.getByLabel(/Also attach the campaign source/).check();
  await page.getByRole("button", { name: "Allow measurement" }).click();
  await page.getByLabel("Your name").fill("Test Visitor");
  await page.getByLabel("Email address").fill("test@example.com");
  await page.getByLabel("Service", { exact: true }).selectOption("web-development");
  await page.getByLabel("Tell us about your project").fill("We need a website for our business.");
  await page.getByRole("button", { name: /Send inquiry/ }).click();
  await expect(page.getByRole("status")).toBeVisible();
  expect(bodies[0].campaign).toBe("uganda-web");
  expect(JSON.stringify(bodies[0])).not.toContain("untrusted");
  await page.getByRole("button", { name: "Privacy choices" }).click();
  await page.getByRole("button", { name: "Keep it off" }).click();
  await page.getByLabel("Your name").fill("Test Visitor");
  await page.getByLabel("Email address").fill("test@example.com");
  await page.getByLabel("Service", { exact: true }).selectOption("web-development");
  await page.getByLabel("Tell us about your project").fill("We need a website for our business.");
  await page.getByRole("button", { name: /Send inquiry/ }).click();
  await expect(page.getByRole("status")).toBeVisible();
  expect(bodies[1].campaign).toBeUndefined();
});
