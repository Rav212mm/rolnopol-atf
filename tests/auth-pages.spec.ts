import { expect, test } from "@playwright/test";

test("#sym:AUTH-02 @auth @smoke @ui login page is visible and loaded", async ({
  page,
}) => {
  const response = await page.goto("/login.html");

  expect(
    response?.status(),
    "the login page must be served",
  ).toBe(200);
  await expect(page).toHaveTitle("Login - Rolnopol");

  await expect(page.getByTestId("login-container")).toBeVisible();
  await expect(page.getByTestId("login-form")).toBeVisible();
  await expect(page.getByTestId("email-input")).toBeVisible();
  await expect(page.getByTestId("password-input")).toBeVisible();
  await expect(page.getByTestId("login-submit-btn")).toBeVisible();
  await expect(page.getByTestId("register-link")).toBeVisible();
});

test("#sym:AUTH-01 @auth @smoke @ui register page is visible and loaded", async ({
  page,
}) => {
  const response = await page.goto("/register.html");

  expect(
    response?.status(),
    "the register page must be served",
  ).toBe(200);
  await expect(page).toHaveTitle("Register - Rolnopol");

  await expect(page.getByTestId("register-container")).toBeVisible();
  await expect(page.getByTestId("register-form")).toBeVisible();
  await expect(page.getByTestId("email-input")).toBeVisible();
  await expect(page.getByTestId("display-name-input")).toBeVisible();
  await expect(page.getByTestId("password-input")).toBeVisible();
  await expect(page.getByTestId("register-submit-btn")).toBeVisible();
  await expect(page.getByTestId("login-link")).toBeVisible();
});