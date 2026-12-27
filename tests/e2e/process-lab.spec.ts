import { test, expect } from "@playwright/test";

test("each service area offers a usable process walkthrough", async ({ page }) => {
  await page.goto("/");
  const explorer = page.locator(".capability-explorer");
  for (const [area, title] of [
    ["AI & Automation", "From inquiry to a reviewed reply"],
    ["Software Engineering", "From booking to an updated record"],
    ["Digital Growth", "From search to a useful inquiry"]
  ]) {
    await explorer.getByRole("button", { name: new RegExp(area) }).click();
    const lab = explorer.getByRole("region", { name: "Interactive process example" });
    await expect(lab.getByRole("heading", { name: title })).toBeVisible();
    await lab.getByRole("button", { name: "Next step" }).click();
    await expect(lab.getByRole("button", { pressed: true })).toHaveCount(1);
    await lab.getByRole("button", { name: /04/ }).click();
    await expect(lab.getByRole("button", { name: "Next step" })).toBeDisabled();
    await lab.getByRole("button", { name: "Play walkthrough" }).click();
    await expect(lab.getByRole("button", { name: "Pause walkthrough" })).toBeVisible();
    await lab.getByRole("button", { name: "Pause walkthrough" }).click();
  }
});
