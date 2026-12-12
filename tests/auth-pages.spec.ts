import { expect, test } from "@playwright/test";

test("#sym:AUTH-10 @auth @smoke @ui @registration register with unique email and redirect to login", async ({
  page,
}) => {
  // Arrange
  const uniqueEmail = `test_${Date.now()}@example.com`;
  const displayName = "Test User";
  const password = "TestPass123!";

  await page.goto("/register.html");

  // Act
  await page.getByTestId("email-input").fill(uniqueEmail);
  await page.getByTestId("display-name-input").fill(displayName);
  await page.getByTestId("password-input").fill(password);
  await page.getByTestId("register-submit-btn").click();

  // Assert
  const banner = page.getByRole("alert");
  await expect(banner).toBeVisible();
  await expect(banner.getByText("Success", { exact: true })).toBeVisible();
  await expect(banner.getByText("Registration successful!")).toBeVisible();
  await expect(page).toHaveURL(/\/login\.html$/);
});

test("#sym:AUTH-02 @auth @smoke @ui login page is visible and loaded", async ({
  page,
}) => {
  const response = await page.goto("/login.html");

  expect(
    response?.status(),
    "the login page must be served",
  ).toBe(200);
  await expect(page).toHaveTitle("Login - Rolnopol");
  await expect(
    page.getByRole("heading", { name: "Login to Your User Account" }),
  ).toBeVisible();

  await expect(page.getByTestId("login-container")).toBeVisible();
  await expect(page.getByTestId("login-form")).toBeVisible();
  const emailInput = page.getByTestId("email-input");
  await expect(emailInput).toBeVisible();
  await expect(emailInput).toHaveAttribute("type", "email");
  await expect(emailInput).toHaveJSProperty("required", true);
  await expect(emailInput).toHaveAccessibleName("Email");

  const passwordInput = page.getByTestId("password-input");
  await expect(passwordInput).toBeVisible();
  await expect(passwordInput).toHaveAttribute("type", "password");
  await expect(passwordInput).toHaveJSProperty("required", true);
  await expect(passwordInput).toHaveAccessibleName("Password");

  await expect(page.getByTestId("login-submit-btn")).toBeVisible();
  await expect(page.getByTestId("login-submit-btn")).toBeEnabled();
  const registerLink = page.getByTestId("register-link");
  await expect(registerLink).toBeVisible();
  await expect(registerLink).toHaveAttribute("href", "/register.html");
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
  await expect(
    page.getByRole("heading", { name: "Create Your User Account" }),
  ).toBeVisible();

  await expect(page.getByTestId("register-container")).toBeVisible();
  await expect(page.getByTestId("register-form")).toBeVisible();
  const emailInput = page.getByTestId("email-input");
  await expect(emailInput).toBeVisible();
  await expect(emailInput).toHaveAttribute("type", "email");
  await expect(emailInput).toHaveJSProperty("required", true);
  await expect(emailInput).toHaveAccessibleName("Email");

  const displayNameInput = page.getByTestId("display-name-input");
  await expect(displayNameInput).toBeVisible();
  await expect(displayNameInput).toHaveAttribute("type", "text");
  await expect(displayNameInput).toHaveJSProperty("required", false);
  await expect(displayNameInput).toHaveAccessibleName("Display Name (optional)");

  const passwordInput = page.getByTestId("password-input");
  await expect(passwordInput).toBeVisible();
  await expect(passwordInput).toHaveAttribute("type", "password");
  await expect(passwordInput).toHaveJSProperty("required", true);
  await expect(passwordInput).toHaveAccessibleName("Password");

  await expect(page.getByTestId("register-submit-btn")).toBeVisible();
  await expect(page.getByTestId("register-submit-btn")).toBeEnabled();
  const loginLink = page.getByTestId("login-link");
  await expect(loginLink).toBeVisible();
  await expect(loginLink).toHaveAttribute("href", "/login.html");
});