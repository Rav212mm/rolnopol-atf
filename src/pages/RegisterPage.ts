import { Locator, Page } from "@playwright/test";
import { PAGE_URLS, PageUrl } from "../constants/pageUrls";
import { BasePage } from "./BasePage";

/** Page Object for the user registration page. */
export class RegisterPage extends BasePage {
  protected readonly url: PageUrl = PAGE_URLS.REGISTER;

  readonly container: Locator;
  readonly form: Locator;
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly displayNameInput: Locator;
  readonly passwordInput: Locator;
  readonly registerSubmitBtn: Locator;
  readonly loginLink: Locator;
  readonly successBanner: Locator;
  readonly emailErrorAlert: Locator;

  constructor(page: Page) {
    super(page);
    this.container = page.getByTestId("register-container");
    this.form = page.getByTestId("register-form");
    this.heading = page.getByRole("heading", { name: "Create Your User Account" });
    this.emailInput = page.getByTestId("email-input");
    this.displayNameInput = page.getByTestId("display-name-input");
    this.passwordInput = page.getByTestId("password-input");
    this.registerSubmitBtn = page.getByTestId("register-submit-btn");
    this.loginLink = page.getByTestId("login-link");
    this.successBanner = page.getByRole("alert");
    this.emailErrorAlert = page
      .getByRole("alert")
      .filter({ hasText: "Please enter a valid email address" });
  }

  /** Fills the registration form and submits it. */
  async register(email: string, password: string, displayName?: string) {
    await this.emailInput.fill(email);
    if (displayName !== undefined) {
      await this.displayNameInput.fill(displayName);
    }
    await this.passwordInput.fill(password);
    await this.registerSubmitBtn.click();
  }
}