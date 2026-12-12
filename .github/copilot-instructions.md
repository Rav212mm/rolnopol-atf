# Copilot Instructions

## Coding Standards

Before writing or reviewing code, read and follow the rules in
[CODING_STANDARDS.md](../CODING_STANDARDS.md). That file is the source of truth
for code-level patterns (e.g. Page Object usage, assertion placement). The
rules below cover additional concerns (commits, test traceability, test
structure) that complement those standards.

## Committing Changes — Conventional Commits

Every commit in this repository MUST follow the
[Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) specification.

### Message structure

```text
<type>[optional scope][optional !]: <description>

[optional body]

[optional footer(s)]
```

Example:

```text
feat(tests): add heading visibility check to example spec

The test now verifies that the H1 heading is visible and has the
expected text, not just that the page loads.

Refs: #12
```

### Specification requirements (MUST)

1. A commit MUST start with a type (a noun, e.g. `feat`, `fix`), optionally
   followed by a scope in parentheses, an optional `!`, and a required colon
   and space.
2. The type `feat` MUST be used when a commit adds a new feature
   (correlates with `MINOR` in SemVer).
3. The type `fix` MUST be used when a commit fixes a bug
   (correlates with `PATCH` in SemVer).
4. The scope (optional) MUST be a noun describing a section of the codebase
   in parentheses, e.g. `fix(parser):`.
5. The description MUST immediately follow the colon and space — a short
   summary of the code changes.
6. The body (optional) MUST begin one blank line after the description and
   MAY consist of any number of paragraphs separated by blank lines.
7. Footers (optional) MUST be separated from the body by a blank line; each
   footer consists of a token, a `: ` or ` #` separator, and a value
   (git trailer format).
8. A footer token MUST use `-` instead of spaces, e.g. `Acked-by`
   (exception: `BREAKING CHANGE`).
9. Breaking changes MUST be marked with `!` before the `:` in the header or
   with a `BREAKING CHANGE: <description>` footer (uppercase).
10. Commit information MUST NOT be treated as case-sensitive, except
    `BREAKING CHANGE`, which MUST be uppercase.

### Allowed types

Types other than `feat` and `fix` are allowed (the spec does not mandate them).
Recommended set (based on [@commitlint/config-conventional](https://github.com/conventional-changelog/commitlint/tree/master/%40commitlint/config-conventional)):

| Type       | Purpose                                          |
| ---------- | ------------------------------------------------ |
| `feat`     | new feature (→ MINOR)                            |
| `fix`      | bug fix (→ PATCH)                                |
| `docs`     | documentation-only changes                       |
| `style`    | formatting, no logic changes                     |
| `refactor` | refactor without behavior change                 |
| `perf`     | performance improvement                          |
| `test`     | add or modify tests (Playwright)                 |
| `build`    | build system or dependency changes               |
| `ci`       | CI configuration changes                         |
| `chore`    | housekeeping: dependencies, configuration        |
| `revert`   | revert a previous commit                         |

### Examples from the official specification

```text
feat: allow provided config object to extend other configs

BREAKING CHANGE: `extends` key in config file is now used for extending other config files
```

```text
feat!: send an email to the customer when a product is shipped
```

```text
feat(api)!: send an email to the customer when a product is shipped
```

```text
feat!: drop support for Node 6

BREAKING CHANGE: use JavaScript features not available in Node 6.
```

```text
docs: correct spelling of CHANGELOG
```

```text
fix: prevent racing of requests

Introduce a request id and a reference to latest request. Dismiss
incoming responses other than from latest request.

Remove timeouts which were used to mitigate the racing issue but are
obsolete now.

Reviewed-by: Z
Refs: #123
```

### Additional rules for this repository

1. **Subject** — short (up to ~72 characters), no trailing period.
2. **Language** — commit subjects and bodies in English.
3. **One commit = one logical change** — if a change fits more than one type,
   split it into separate commits.
4. **Body** — explain *why*, not *what* (the diff shows the *what*).
5. **Reverts** — use the `revert` type with a `Refs:` footer pointing to the
   reverted commits, e.g. `revert: let us never again speak of the noodle
   incident` + `Refs: 676104e, a215868`.
6. **Never commit** secrets, temporary files, or artifacts
   (`test-results/`, `playwright-report/`, `node_modules/`).

### Co-authored-by footer

```text
Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>
```

Add the `Co-authored-by` trailer for Copilot at the end of the commit message,
unless the user explicitly asks to omit it.

## Writing Tests — Test Plan Traceability

Every test MUST be traceable to an entry in [TEST_PLAN.md](../TEST_PLAN.md).

### Rules

1. **Reference the plan ID.** When creating or modifying a test, include the
   corresponding test plan ID as a `#sym:` tag in the test title, using the
   exact ID from the `ID` column of the relevant table in `TEST_PLAN.md`
   (e.g. `AUTH-02`, `MKT-03`, `SUR-04`).
2. **Keep tags in the title.** Tags live in the Playwright test title so that
   `--grep` selection works; the `#sym:` tag goes together with the module and
   type tags:

   ```ts
   test("#sym:AUTH-02 @auth @smoke @ui login with valid credentials", async ({ page }) => {
     // ...
   });
   ```

3. **Use the documented tags.** Module and type tags MUST come from the
   **Tags** section of `TEST_PLAN.md` (`@auth`, `@smoke`, `@negative`, etc.).
   Do not invent new tags without updating the plan first.
4. **Keep the reference updated.** When a test's scope, expected result, or
   coverage changes, update both the test and its row in `TEST_PLAN.md` in the
   same change. If a test no longer matches its plan entry, fix the mismatch
   instead of leaving it stale.
5. **New tests need a plan entry.** Before writing a test that has no matching
   ID in `TEST_PLAN.md`, add a new row (with a new unique ID following the
   existing `XXX-NN` convention) to the appropriate section of the plan.
6. **Tests without a plan entry.** A test that intentionally covers behavior
   outside the plan (e.g. a generic site-load check) MUST still carry its
   module/type tags, but MAY omit the `#sym:` tag.

## Writing Tests — Arrange-Act-Assert Pattern

Every test MUST follow the **Arrange-Act-Assert** (AAA) pattern with
`// Arrange`, `// Act`, `// Assert` comments marking each phase.

- **Arrange** — preconditions: test data, navigation, mocks. No assertions.
- **Act** — the action under test (click, fill, API call). One logical action per test.
- **Assert** — all `expect()` calls. Group related assertions together.