import { test, expect } from "@playwright/test";

test("loads the local testing site", async ({ page }) => {
  const response = await page.goto("/");

  expect(response?.ok()).toBe(true);
  await expect(page).toHaveTitle("Rolnopol ATF");
  await expect(
    page.getByRole("heading", { name: "Rolnopol ATF" }),
  ).toBeVisible();
});
