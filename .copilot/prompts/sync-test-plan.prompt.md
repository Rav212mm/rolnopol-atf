---
name: sync-test-plan
description: Use when tests have changed (added, removed, or renamed) and TEST_PLAN.md must be brought back in sync with the implemented Playwright tests.
---

<!-- Tip: Use /create-prompt in chat to generate content with agent assistance -->

# Sync TEST_PLAN.md with implemented tests

Review `TEST_PLAN.md` and verify that it matches the currently implemented
Playwright tests. Follow the traceability rules in
`.github/copilot-instructions.md` → "Writing Tests — Test Plan Traceability".

## Steps

1. **Collect implemented tests.** Scan all `tests/**/*.spec.ts` files and
   extract every test title, including its `#sym:<ID>` tag and module/type
   tags (`@auth`, `@smoke`, `@negative`, etc.).

2. **Collect plan entries.** Read every table row in `TEST_PLAN.md`
   (ID, Test, Expected, Tags).

3. **Compare in both directions:**
   - **Plan → tests:** every plan ID has a matching test carrying the
     corresponding `#sym:<ID>` tag. Flag IDs with no test as *uncovered*.
   - **Tests → plan:** every test with a `#sym:` tag matches an existing plan
     row. Flag tests whose ID is missing from the plan as *orphaned*.
   - **Tag consistency:** tags in the test title match the Tags column of the
     plan row (module and type tags from the plan's Tags section).
   - **Scope consistency:** the test's assertions still cover the plan row's
     Expected result; flag rows whose expected behavior drifted.

4. **Report findings** as a short list grouped by category (uncovered IDs,
   orphaned tests, tag mismatches, scope drift). Do not modify files yet.

5. **Fix mismatches** (after confirmation):
   - Update `TEST_PLAN.md` rows so they reflect the current tests.
   - For orphaned tests, add a new row with a new unique ID following the
     existing `XXX-NN` convention in the appropriate section.
   - For uncovered IDs, either mark the row as not implemented or ask whether
     the test should be written.
   - Keep `#sym:` tags in test titles in sync with the plan.

## Rules

- Never invent new tags — tags must come from the Tags section of
  `TEST_PLAN.md`.
- One logical change per commit; use Conventional Commits
  (`test:` for test changes, `docs:` for plan-only changes).
- Tests without a plan entry may omit `#sym:` but must still carry
  module/type tags.