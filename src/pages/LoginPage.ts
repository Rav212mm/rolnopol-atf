import { Locator, Page } from "@playwright/test";
import { PAGE_URLS, PageUrl } from "../constants/pageUrls";
import { BasePage } from "./BasePage";

/** Page Object for the login page. */
export class LoginPage extends BasePage {
  protected readonly url: PageUrl = PAGE_URLS.LOGIN;

  readonly container: Locator;
  readonly form: Locator;
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitBtn: Locator;
  readonly registerLink: Locator;

  constructor(page: Page) {
    super(page);
    this.container = page.getByTestId("login-container");
    this.form = page.getByTestId("login-form");
    this.heading = page.getByRole("heading", { name: "Login to Your User Account" });
    this.emailInput = page.getByTestId("email-input");
    this.passwordInput = page.getByTestId("password-input");
    this.submitBtn = page.getByTestId("login-submit-btn");
    this.registerLink = page.getByTestId("register-link");
  }
}