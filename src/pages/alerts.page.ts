import { Locator, Page } from "@playwright/test";

export class AlertsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly alertsList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { level: 1 }).first();
    // TODO: verify this test id against the live app (requires alertsEnabled flag).
    this.alertsList = page.getByTestId("alerts-list");
  }

  async goto() {
    await this.page.goto("/alerts.html");
  }
}