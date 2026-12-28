import { expect, test } from "@playwright/test";
import { services } from "../../lib/catalog";
import { walkthroughs } from "../../lib/service-walkthroughs";

for (const service of services) {
  test(`${service.slug} exposes its own interactive examples`, async ({ page }) => {
    const examples = walkthroughs[service.slug];
    expect(examples).toHaveLength(2);
    await page.goto("/services/" + service.slug);
    const walk = page.getByRole("region", { name: "See the work in action." });
    await expect(walk).toBeVisible();
    await walk.getByRole("button", { name: examples[1].name }).click();
    await expect(walk.getByRole("heading", { name: examples[1].steps[0].title })).toBeVisible();
    await walk.getByRole("button", { name: "Next step" }).click();
    await expect(walk.getByRole("heading", { name: examples[1].steps[1].title })).toBeVisible();
    await walk.getByRole("button", { name: "Restart" }).click();
    await expect(walk.getByRole("heading", { name: examples[1].steps[0].title })).toBeVisible();
    await walk.getByRole("button", { name: "Play example" }).click();
    await expect(walk.getByRole("button", { name: "Pause" })).toBeVisible();
    await walk.getByRole("button", { name: "Pause" }).click();
  });
}
