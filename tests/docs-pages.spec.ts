import { expect, test, type Page } from "@playwright/test";

const docsPages = [
  {
    path: "/docs.html",
    symId: "DOC-01",
    name: "docs page",
    title: "Documentation - Rolnopol",
    heading: (page: Page) => page.getByRole("heading", { level: 1 }).first(),
  },
  {
    path: "/swagger.html",
    symId: "DOC-02",
    name: "swagger page",
    title: "Rolnopol - Swagger",
    // Swagger UI is embedded in an iframe, not an H1.
    heading: (page: Page) => page.locator("#swagger-frame"),
  },
] as const;

for (const { path, symId, name, title, heading } of docsPages) {
  test(`#sym:${symId} @docs @smoke @ui ${name} is served without console errors`, async ({
    page,
  }) => {
    // Arrange
    const consoleErrors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") {
        consoleErrors.push(message.text());
      }
    });

    // Act
    const response = await page.goto(path);

    // Skip if local testing site doesn't serve these routes.
    test.skip(
      response?.status() === 404,
      `${path} is not served by the local testing site (server.js); run against the real app`,
    );

    // Assert
    expect(
      response?.status(),
      `the ${name} must be served`,
    ).toBe(200);

    await expect(page).toHaveTitle(title);

    await expect(heading(page)).toBeVisible();

    expect(
      consoleErrors,
      `the ${name} must load without console errors`,
    ).toEqual([]);
  });
}