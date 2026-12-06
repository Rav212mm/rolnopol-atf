import { expect, test } from "@playwright/test";

// Smoke tests for the documentation pages served by the real app on :3000.
// The local testing site (server.js) does not serve these routes, so the
// tests are skipped unless the app is reachable.

const docsPages = [
  {
    path: "/docs.html",
    symId: "DOC-01",
    name: "docs page",
    title: "Documentation - Rolnopol",
    // docs.html renders its own H1 heading.
    heading: page => page.getByRole("heading", { level: 1 }).first(),
  },
  {
    path: "/swagger.html",
    symId: "DOC-02",
    name: "swagger page",
    title: "Rolnopol - Swagger",
    // swagger.html embeds Swagger UI in an iframe instead of an H1.
    heading: page => page.locator("#swagger-frame"),
  },
] as const;

for (const { path, symId, name, title, heading } of docsPages) {
  test(`#${symId} @docs @smoke @ui ${name} is served without console errors`, async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") {
        consoleErrors.push(message.text());
      }
    });

    const response = await page.goto(path);

    // The local testing site (server.js) does not serve these routes; skip
    // instead of failing when it is the app under test.
    test.skip(
      response?.status() === 404,
      `${path} is not served by the local testing site (server.js); run against the real app`,
    );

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