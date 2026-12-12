import { Locator, Page } from "@playwright/test";
import { PAGE_URLS, PageUrl } from "../constants/pageUrls";
import { BasePage } from "./BasePage";

/** Page Object for the documentation page. */
export class DocsPage extends BasePage {
  protected readonly url: PageUrl = PAGE_URLS.DOCS;

  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole("heading", { level: 1 }).first();
  }
}