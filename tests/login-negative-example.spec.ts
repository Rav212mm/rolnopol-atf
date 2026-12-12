import { expect, test } from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage";

test.describe("negative login", () => {
  test("#sym:AUTH-11 @auth @negative @ui login with invalid credentials shows an error", async ({
    page,
  }) => {
    // Arrange
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Act
    await loginPage.login("nieistniejacy@example.com", "WrongPassword123!");

    // Assert
    await expect(loginPage.errorAlert).toContainText("Invalid credentials");
  });

  test("#sym:AUTH-11 @auth @negative @ui login with malformed email shows validation error", async ({
    page,
  }) => {
    // Arrange
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Act
    await loginPage.login("niepoprawny-email", "AnyPassword123!");

    // Assert
    await expect(loginPage.errorAlert).toContainText(
      "Please enter a valid email address",
    );
  });

  test("#sym:AUTH-11 @auth @negative @ui login with empty required fields uses browser validation", async ({
    page,
  }) => {
    // Arrange
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Act
    await loginPage.login("", "");

    // Assert
    const emailIsValid = await loginPage.emailInput.evaluate(
      (input) => input instanceof HTMLInputElement && input.checkValidity(),
    );
    expect(emailIsValid).toBe(false);
    await expect(loginPage.errorAlert).toContainText("Password is required");
  });
});
