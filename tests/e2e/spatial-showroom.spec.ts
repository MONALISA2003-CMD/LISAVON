import { expect, test } from "@playwright/test";
import { services } from "../../lib/catalog";

for (const service of services) {
  test(service.slug + " presents a controllable spatial journey", async ({ page }) => {
    await page.goto("/services/" + service.slug);
    const scene = page.getByRole("region", { name: "Explore the experience." });
    await expect(scene).toBeVisible();
    await scene.getByRole("button", { name: "Next step" }).click();
    await expect(scene.getByRole("button", { name: "Restart" })).toBeEnabled();
    await scene.getByRole("button", { name: "Restart" }).click();
    await scene.getByRole("button", { name: "Play journey" }).click();
    await scene.getByRole("button", { name: "Pause journey" }).click();
  });
}

test("fashion sizes and travel destinations update the gallery", async ({ page }) => {
  await page.goto("/services/web-development");
  const scene = page.getByRole("region", { name: "Explore the experience." });
  await scene.getByRole("button", { name: "Next step" }).click();
  await scene.getByRole("button", { name: "L", exact: true }).click();
  await expect(scene.getByText(/Size L/)).toBeVisible();
  await scene.getByRole("button", { name: "Travel gallery" }).click();
  await scene.getByRole("button", { name: "Paris" }).click();
  await scene.getByRole("button", { name: "Next step" }).click();
  await expect(scene.getByText("A stay in Paris")).toBeVisible();
});

test("campaign calculator handles zero inquiries", async ({ page }) => {
  await page.goto("/services/paid-search");
  const scene = page.getByRole("region", { name: "Explore the experience." });
  await scene.getByLabel("Inquiries", { exact: true }).fill("0");
  await expect(scene.getByText("Unavailable")).toBeVisible();
});
