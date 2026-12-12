import { Locator, Page } from "@playwright/test";

export class SwaggerPage {
  readonly page: Page;
  readonly swaggerFrame: Locator;

  constructor(page: Page) {
    this.page = page;
    this.swaggerFrame = page.locator("#swagger-frame");
  }

  async goto() {
    await this.page.goto("/swagger.html");
  }
}