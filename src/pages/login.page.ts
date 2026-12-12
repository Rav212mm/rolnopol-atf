import { Locator, Page } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly container: Locator;
  readonly form: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitBtn: Locator;
  readonly registerLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.container = page.getByTestId("login-container");
    this.form = page.getByTestId("login-form");
    this.emailInput = page.getByTestId("email-input");
    this.passwordInput = page.getByTestId("password-input");
    this.submitBtn = page.getByTestId("login-submit-btn");
    this.registerLink = page.getByTestId("register-link");
  }

  async goto() {
    await this.page.goto("/login.html");
  }
}