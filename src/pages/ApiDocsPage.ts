import { Locator, Page } from "@playwright/test";
import { PAGE_URLS, PageUrl } from "../constants/pageUrls";
import { BasePage } from "./BasePage";

export class ApiDocsPage extends BasePage {
  protected readonly url: PageUrl = PAGE_URLS.API_DOCS;

  readonly swaggerFrame: Locator;

  constructor(page: Page) {
    super(page);
    this.swaggerFrame = page.locator("#swagger-frame");
  }
}