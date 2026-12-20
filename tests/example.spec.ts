import { expect, test } from "@playwright/test";

test("@smoke @ui loads the local testing site", async ({ page }) => {
  // Arrange

  // Act
  const response = await page.goto("/");

  // Assert
  expect(
    response?.status(),
    "the test site must answer on the configured baseURL",
  ).toBe(200);
  await expect(page).toHaveTitle("Rolnopol");

  const title = page.locator("#home-legacy-header .main-title");
  await expect(title).toBeVisible();
  await expect(title).toHaveText("Rolnopol");
  await expect(
    page.getByRole("heading", { name: "Zarządzaj gospodarstwem z jednego miejsca." }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Załóż konto" })).toHaveAttribute(
    "href",
    "/register.html",
  );
  await expect(page.getByRole("heading", { name: "Mniej rozproszonych notatek. Więcej kontroli." })).toBeVisible();
});
