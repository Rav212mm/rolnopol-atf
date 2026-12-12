import { Locator, Page } from "@playwright/test";
import { PAGE_URLS, PageUrl } from "../constants/pageUrls";
import { BasePage } from "./BasePage";

/** Page Object for the alerts page. */
export class AlertsPage extends BasePage {
  protected readonly url: PageUrl = PAGE_URLS.ALERTS;

  readonly heading: Locator;
  readonly alertsList: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole("heading", { level: 1 }).first();
    this.alertsList = page.getByTestId("alerts-list");
  }
}