import { Page } from "@playwright/test";
import { PageUrl } from "../constants/pageUrls";

/**
 * Base class for all Page Objects.
 */
export abstract class BasePage {
  readonly page: Page;

  /** Route this page is served at. */
  protected abstract readonly url: PageUrl;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(this.url);
  }
}