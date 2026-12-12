# Coding Standards

## Page Object Pattern

Page Objects represent a page or reusable UI area and keep Playwright locators
and interactions in one place.

### Rules

- Keep locators in the Page Object. Prefer stable test IDs or accessible roles.
- Use clear methods for user actions, such as `register()` or `goto()`.
- Keep methods focused on UI interactions. Avoid test logic or data setup.
- Return a `Locator` when a test needs to inspect a specific element.
- Do **not** include assertions inside Page Objects.
- Keep all verifications in test files only. Use `expect()` in tests, not in
  Page Objects.
- Keep test intent visible in test files; assertions should remain close to
  the behavior they verify.
- Reuse a Page Object for repeated workflows, but do not create one for a
  single simple interaction.

### Example

```ts
// Page Object
class RegisterPage {
  readonly successBanner: Locator;

  async register(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.registerSubmitBtn.click();
  }
}

// Test file
await registerPage.register(email, password);
await expect(registerPage.successBanner).toBeVisible();
```

## Comments

- Explain **why**, not **what**.
- Use concise JSDoc on classes and public methods to state intent or context.
- No stale TODOs or commented-out code.

## Test Structure

- Follow **Arrange-Act-Assert** with `// Arrange`, `// Act`, `// Assert` comments.
- One logical action per test; all assertions grouped at the end.

## Test Plan Traceability

- Every test carries a `#sym:<ID>` tag matching its row in `TEST_PLAN.md`.
- Use only tags defined in the plan's **Tags** section.
- Tests outside the plan may omit `#sym:` but must still have module/type tags.
- Keep test and plan row in sync when scope changes.