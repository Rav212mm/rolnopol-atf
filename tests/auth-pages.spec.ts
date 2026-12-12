import { expect, test } from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage";
import { RegisterPage } from "../src/pages/RegisterPage";
import { uniqueEmail } from "../src/helpers/testDataHelpers";

test("#sym:AUTH-10 @auth @smoke @ui @registration register with unique email and redirect to login", async ({
  page,
}) => {
  // Arrange
  const registerPage = new RegisterPage(page);
  const email = uniqueEmail();
  const displayName = "Test User";
  const password = "TestPass123!";

  await registerPage.goto();

  // Act
  await registerPage.register(email, password, displayName);

  // Assert
  const banner = registerPage.successBanner;
  await expect(banner).toBeVisible();
  await expect(banner.getByText("Success", { exact: true })).toBeVisible();
  await expect(banner.getByText("Registration successful!")).toBeVisible();
  await expect(page).toHaveURL(/\/login\.html$/);
});

test("#sym:AUTH-12 @auth @negative @ui @registration reject malformed email and short password", async ({
  page,
}) => {
  // Arrange
  const registerPage = new RegisterPage(page);
  await registerPage.goto();

  // Act
  await registerPage.register("niepoprawny-email", "x");

  // Assert
  expect(
    await registerPage.emailInput.evaluate(
      (input) => input instanceof HTMLInputElement && input.checkValidity(),
    ),
  ).toBe(false);
  expect(
    await registerPage.passwordInput.evaluate(
      (input) => input instanceof HTMLInputElement && input.checkValidity(),
    ),
  ).toBe(false);
  await expect(
    registerPage.errorAlert.filter({ hasText: "Please enter a valid email address" }),
  ).toBeVisible();
});

test("#sym:AUTH-02 @auth @smoke @ui login page is visible and loaded", async ({
  page,
}) => {
  // Arrange
  const loginPage = new LoginPage(page);

  // Act
  const response = await page.goto("/login.html");

  // Assert
  expect(
    response?.status(),
    "the login page must be served",
  ).toBe(200);
  await expect(page).toHaveTitle("Login - Rolnopol");
  await expect(loginPage.heading).toBeVisible();

  await expect(loginPage.container).toBeVisible();
  await expect(loginPage.form).toBeVisible();
  await expect(loginPage.emailInput).toBeVisible();
  await expect(loginPage.emailInput).toHaveAttribute("type", "email");
  await expect(loginPage.emailInput).toHaveJSProperty("required", true);
  await expect(loginPage.emailInput).toHaveAccessibleName("Email");

  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.passwordInput).toHaveAttribute("type", "password");
  await expect(loginPage.passwordInput).toHaveJSProperty("required", true);
  await expect(loginPage.passwordInput).toHaveAccessibleName("Password");

  await expect(loginPage.submitBtn).toBeVisible();
  await expect(loginPage.submitBtn).toBeEnabled();
  await expect(loginPage.registerLink).toBeVisible();
  await expect(loginPage.registerLink).toHaveAttribute("href", "/register.html");
});

test("#sym:AUTH-01 @auth @smoke @ui register page is visible and loaded", async ({
  page,
}) => {
  // Arrange
  const registerPage = new RegisterPage(page);

  // Act
  const response = await page.goto("/register.html");

  // Assert
  expect(
    response?.status(),
    "the register page must be served",
  ).toBe(200);
  await expect(page).toHaveTitle("Register - Rolnopol");
  await expect(registerPage.heading).toBeVisible();

  await expect(registerPage.container).toBeVisible();
  await expect(registerPage.form).toBeVisible();
  await expect(registerPage.emailInput).toBeVisible();
  await expect(registerPage.emailInput).toHaveAttribute("type", "email");
  await expect(registerPage.emailInput).toHaveJSProperty("required", true);
  await expect(registerPage.emailInput).toHaveAccessibleName("Email");

  await expect(registerPage.displayNameInput).toBeVisible();
  await expect(registerPage.displayNameInput).toHaveAttribute("type", "text");
  await expect(registerPage.displayNameInput).toHaveJSProperty("required", false);
  await expect(registerPage.displayNameInput).toHaveAccessibleName("Display Name (optional)");

  await expect(registerPage.passwordInput).toBeVisible();
  await expect(registerPage.passwordInput).toHaveAttribute("type", "password");
  await expect(registerPage.passwordInput).toHaveJSProperty("required", true);
  await expect(registerPage.passwordInput).toHaveAccessibleName("Password");

  await expect(registerPage.registerSubmitBtn).toBeVisible();
  await expect(registerPage.registerSubmitBtn).toBeEnabled();
  await expect(registerPage.loginLink).toBeVisible();
  await expect(registerPage.loginLink).toHaveAttribute("href", "/login.html");
});