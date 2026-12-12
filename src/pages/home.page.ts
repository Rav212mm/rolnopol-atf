import { Locator, Page } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly heading: Locator;
  readonly tagline: Locator;
  readonly startFreeBtn: Locator;
  readonly signInBtn: Locator;
  readonly statUsers: Locator;
  readonly statFarms: Locator;
  readonly statArea: Locator;
  readonly statStaff: Locator;
  readonly statAnimals: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { level: 1 }).first();
    this.tagline = page.locator(".home-modern-header__tagline");
    // Scope CTA links to the hero actions block; the page also contains a
    // hidden #cta-section with duplicate "Start free"/"Sign in" links.
    const heroActions = page.locator(".home-modern-actions");
    this.startFreeBtn = heroActions.getByRole("link", { name: /start free/i });
    this.signInBtn = heroActions.getByRole("link", { name: /sign in/i });
    // The home page renders one of three layouts (legacy / modern /
    // instrumentality) depending on feature flags, so stat locators accept
    // any of the three id variants.
    this.statUsers = page.locator("#stat-users, #modern-stat-users, #instrumentality-stat-users");
    this.statFarms = page.locator("#stat-farms, #modern-stat-farms, #instrumentality-stat-farms");
    this.statArea = page.locator("#stat-area, #modern-stat-area, #instrumentality-stat-area");
    this.statStaff = page.locator("#stat-staff, #modern-stat-staff, #instrumentality-stat-staff");
    this.statAnimals = page.locator("#stat-animals, #modern-stat-animals, #instrumentality-stat-animals");
  }

  async goto() {
    await this.page.goto("/");
  }
}