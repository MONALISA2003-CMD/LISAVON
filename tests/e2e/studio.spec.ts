import { test, expect } from "@playwright/test";

test("studio capabilities and service previews respond to input", async ({ page }) => {
  await page.goto("/");
  await page.locator(".studio-hero").getByRole("button", { name: /Software Engineering/ }).click();
  await expect(page.getByText("Build websites, apps and systems around the way your business works.").first()).toBeVisible();
  await page.locator(".studio-hero").getByRole("button", { name: "Pause motion" }).click();
  await expect(page.locator(".studio-hero").getByRole("button", { name: "Resume motion" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Browse service areas" }).click();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "RAG & Knowledge Systems" }).click();
  await expect(page.getByRole("heading", { name: "Find answers in the knowledge you already have." })).toBeVisible();
  await page.getByRole("button", { name: "Product manual" }).click();
  await page.getByRole("button", { name: /Retrieve/ }).click();
  await expect(page.getByText("The relevant passage is selected from the current manual.")).toBeVisible();
  await page.getByRole("link", { name: "Discuss this project" }).click();
  await expect(page.getByLabel("Service", { exact: true })).toHaveValue("rag-assistants");
});

test("homepage brand and service explorer expose practical capabilities", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero-wordmark")).toHaveAttribute("alt", "LISAVON");
  const explorer = page.locator(".capability-explorer");
  await explorer.getByRole("button", { name: /Digital Growth/ }).click();
  await explorer.getByText(/Explore capabilities/).first().click();
  await expect(explorer.getByText("Technical SEO").first()).toBeVisible();
  await expect(explorer.getByText("Why work with LISAVON").first()).toBeVisible();
  await explorer.getByRole("button", { name: /Software Engineering/ }).click();
  await expect(explorer.getByText("Business websites").first()).toBeVisible();
});

test("service preview works with reduced motion on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/services/mobile-apps");
  await page.getByRole("button", { name: "Booking" }).click();
  await page.getByRole("button", { name: /Confirm/ }).click();
  await expect(page.getByText("The app displays the confirmed booking.")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
