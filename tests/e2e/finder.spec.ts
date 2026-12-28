import { test, expect } from "@playwright/test";

test("project finder links recommendations to the right inquiry", async ({ page }) => {
  await page.goto("/");
  const finder = page.locator(".service-finder");
  await finder.getByRole("button", { name: "Find answers in documents" }).click();
  await expect(finder.getByRole("heading", { name: "RAG & Knowledge Systems" })).toBeVisible();
  await expect(finder.getByRole("link", { name: "Discuss this project" })).toHaveAttribute("href", "/contact?service=rag-assistants");
  await finder.getByRole("button", { name: "Plan paid campaigns" }).click();
  await expect(finder.getByRole("link", { name: /Read about the service/ })).toHaveAttribute("href", "/services/paid-search");
});
