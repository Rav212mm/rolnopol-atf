import { expect, test } from "@playwright/test";

test("@smoke @ui loads the local testing site", async ({ page }) => {
  const response = await page.goto("/");

  expect(
    response?.status(),
    "the test site must answer on the configured baseURL",
  ).toBe(200);
  await expect(page).toHaveTitle("Rolnopol ATF");

  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toBeVisible();
  await expect(heading).toHaveText("Rolnopol ATF");
});
