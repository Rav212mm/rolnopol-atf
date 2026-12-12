import { Locator, Page } from "@playwright/test";
import { PAGE_URLS, PageUrl } from "../constants/pageUrls";
import { BasePage } from "./BasePage";

export class AlertsPage extends BasePage {
  protected readonly url: PageUrl = PAGE_URLS.ALERTS;

  readonly heading: Locator;
  readonly alertsList: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole("heading", { level: 1 }).first();
    // TODO: verify this test id against the live app (requires alertsEnabled flag).
    this.alertsList = page.getByTestId("alerts-list");
  }
}