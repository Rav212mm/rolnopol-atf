# Rolnopol ATF — Test Plan

Source: `http://localhost:3000/docs.html` (`GET /api/v1/documentation`).

## Setup

- App: `http://localhost:3000`, API: `/api/v1/`, Chromium (Playwright)
- Demo accounts: `demo@example.com`/`demo123`, `test@example.com`/`brownPass123`, `emptyuser@rolnopol.demo.pl`/`demoPass123` (no data)
- Set feature flags explicitly before flag-dependent tests

## Tags

Tags are Playwright annotations (`@tag`) used to select tests via `--grep`:

- **Module tags:** `@auth` `@farm` `@marketplace` `@finance` `@alerts` `@contact` `@map` `@survival` `@synthetic` `@webmcp` `@rbac` `@docs`
- **Type tags:** `@smoke` (critical happy path), `@negative` (error/edge cases), `@security` (auth, access control, abuse), `@flags` (requires feature flags set), `@api` (API-level checks), `@ui` (browser UI checks), `@registration` (user registration flows)
- **Traceability tag:** `#sym:<ID>` links a test to its row in this plan (e.g. `#sym:AUTH-02`). Every test covering a plan entry MUST carry it in the test title; keep it in sync with the table below. See `.github/copilot-instructions.md` → "Writing Tests — Test Plan Traceability".

Examples:

```bash
npx playwright test --grep "@smoke"
npx playwright test --grep "@marketplace"
npx playwright test --grep "@security"
npx playwright test --grep "@flags" --grep-invert "@negative"
```

## Auth

| ID | Test | Expected | Tags |
| --- | --- | --- | --- |
| AUTH-01 | Register page is visible and loaded | Page served with status 200; title "Register - Rolnopol"; heading "Create Your User Account" visible; container and form visible; email/password fields have correct types, required attribute, and accessible labels; display-name field is optional; submit button enabled; login-link points to `/login.html` | `@auth` `@smoke` `@ui` |
| AUTH-02 | Login page is visible and loaded | Page served with status 200; title "Login - Rolnopol"; heading "Login to Your User Account" visible; container and form visible; email/password fields have correct types, required attribute, and accessible labels; submit button enabled; register-link points to `/register.html` | `@auth` `@smoke` `@ui` |
| AUTH-03 | Login (wrong password) | 401 "Invalid credentials" | `@auth` `@negative` `@api` |
| AUTH-04 | Register (existing email) | 409 "User with this email already exists" | `@auth` `@negative` `@api` |
| AUTH-05 | Register (invalid data) | 400 "Validation failed: ..." | `@auth` `@negative` `@api` |
| AUTH-06 | Login (deactivated account) | 401 "Account is deactivated" | `@auth` `@negative` `@api` |
| AUTH-07 | Logout | Cookies cleared, session invalidated | `@auth` `@smoke` `@ui` |
| AUTH-08 | Session | Expiration: user 24 h, admin 1 h | `@auth` `@security` |
| AUTH-09 | Login rate limit | Throttled after repeated failed attempts | `@auth` `@negative` `@security` |
| AUTH-10 | Register (happy path, unique email) | Fill form with unique email, display name, password; submit; "Registration successful!" notification visible; redirect to `/login.html` | `@auth` `@smoke` `@ui` `@registration` |
| AUTH-11 | Login (negative UI cases) | Invalid credentials show "Invalid credentials"; malformed email shows "Please enter a valid email address"; empty required fields remain on the login page and fail browser validation | `@auth` `@negative` `@ui` |
| AUTH-12 | Register (invalid email and short password) | Malformed email and password shorter than 3 characters fail browser validation; submission shows "Please enter a valid email address" | `@auth` `@negative` `@ui` `@registration` |

## Farm

| ID | Test | Expected | Tags |
| --- | --- | --- | --- |
| FARM-01 | Add field (name, area) | Visible in farm overview | `@farm` `@smoke` `@ui` |
| FARM-02 | Add animals, assign to field | Visible under the field | `@farm` `@ui` |
| FARM-03 | Add staff, create assignment | Staff assigned to field | `@farm` `@ui` |
| FARM-04 | Edit/remove resource | Changes reflected in farm data | `@farm` `@ui` |

## Marketplace

| ID | Test | Expected | Tags |
| --- | --- | --- | --- |
| MKT-01 | Offer on unassigned asset | Status `active`, visible to others | `@marketplace` `@smoke` `@api` |
| MKT-02 | Offer on assigned asset | Status `unavailable` | `@marketplace` `@negative` `@api` |
| MKT-03 | Buy offer | Balances updated, ownership transferred, status `sold`, transactions on both sides | `@marketplace` `@smoke` `@api` |
| MKT-04 | Buy own offer | Blocked | `@marketplace` `@negative` `@api` |
| MKT-05 | Buy without funds (1000 ROL, balance 420) | Blocked: "Insufficient funds: overdraft is not allowed." | `@marketplace` `@negative` `@api` |
| MKT-06 | Cancel offer | Status `cancelled`, no transaction | `@marketplace` `@api` |

## Finance

| ID | Test | Expected | Tags |
| --- | --- | --- | --- |
| FIN-01 | Balance and history | Displayed correctly | `@finance` `@smoke` `@ui` |
| FIN-02 | Balance after purchase | Buyer expense + seller income | `@finance` `@api` |
| FIN-03 | Transfer funds | Both balances updated, transaction recorded | `@finance` `@api` |
| FIN-04 | Transfer without funds | Blocked (no overdraft) | `@finance` `@negative` `@api` |

## Alerts (flags)

| ID | Test | Expected | Tags |
| --- | --- | --- | --- |
| ALR-01 | `/alerts.html` with `alertsEnabled` on | Alerts listed, nav link visible | `@alerts` `@flags` `@ui` |
| ALR-02 | `GET /alerts` with `alertsEnabled` off | 404 | `@alerts` `@flags` `@negative` `@api` |
| ALR-03 | `/alerts`, `/alerts/history`, `/alerts/upcoming` | 200, public (no login) | `@alerts` `@api` |
| ALR-04 | Severity filter (`alertsSeverityFilterEnabled`) | Filters; hidden and cleared when off | `@alerts` `@flags` `@ui` |
| ALR-05 | `/alerts/celebration-events` | Only with `alertsEnabled` + `celebrationEventsEnabled` | `@alerts` `@flags` `@api` |
| ALR-06 | `POST /alerts-chat/messages` | Only with `alertsEnabled` + `alertsAiAssistantEnabled` | `@alerts` `@flags` `@api` |

## Contact form

| ID | Test | Expected | Tags |
| --- | --- | --- | --- |
| CON-01 | Submit on `/contact.html` | `POST /api/contact` OK, confirmation shown | `@contact` `@smoke` `@ui` |
| CON-02 | Flag off | "contact unavailable" notice, API 404 | `@contact` `@flags` `@negative` `@api` |

## Map

| ID | Test | Expected | Tags |
| --- | --- | --- | --- |
| MAP-01 | `/map`, `/map/fieldsmap`, `/map/districts` (logged in) | 200 | `@map` `@smoke` `@api` |
| MAP-02 | Same endpoints without session | Rejected (login required) | `@map` `@negative` `@security` `@api` |

## Survival (flags)

| ID | Test | Expected | Tags |
| --- | --- | --- | --- |
| SUR-01 | Flag off (page and API) | 404 — checked before auth | `@survival` `@flags` `@negative` `@api` |
| SUR-02 | Flag on, no session | Page → redirect to `/login.html`; API → 401 | `@survival` `@flags` `@negative` `@security` `@api` |
| SUR-03 | Only `x-api-key` | 401 | `@survival` `@negative` `@security` `@api` |
| SUR-04 | `POST /survival/sessions` | Session created, server issues seed | `@survival` `@flags` `@smoke` `@api` |
| SUR-05 | Snapshot (PUT) | Saved ≤256 KB, resumable | `@survival` `@flags` `@api` |
| SUR-06 | Close session (PATCH: won/lost/abandoned) | Status recorded; one open expedition per player | `@survival` `@flags` `@api` |
| SUR-07 | `/survival/scoreboard`, `/survival/progress` | League table, streak, unlocked scenarios | `@survival` `@flags` `@api` |
| SUR-08 | Out-of-range values (days, health) | Rejected | `@survival` `@negative` `@api` |

## Synthetic monitoring

| ID | Test | Expected | Tags |
| --- | --- | --- | --- |
| SYN-01 | No headers | No `X-Synthetic-Traffic` | `@synthetic` `@api` |
| SYN-02 | `X-Synthetic-Test: true` | `X-Synthetic-Traffic: synthetic` | `@synthetic` `@api` |
| SYN-03 | `X-Synthetic-Token: <SYNTHETIC_TOKEN>` | `synthetic_verified`, `X-Synthetic-Verified: true`, general rate limit skipped | `@synthetic` `@security` `@api` |
| SYN-04 | Wrong token | Label `synthetic` only, never rejected | `@synthetic` `@negative` `@api` |

## WebMCP

| ID | Test | Expected | Tags |
| --- | --- | --- | --- |
| WBM-01 | `webMcpEnabled` + login → `document.modelContext.getTools()` | `rolnopol.*` tools registered per page | `@webmcp` `@flags` `@ui` |
| WBM-02 | Expired session | `{ ok: false, error: 'not_authenticated' }`, no redirect | `@webmcp` `@negative` `@security` `@ui` |
| WBM-03 | Invalid arguments | `{ ok: false, error: 'invalid_input', details: [...] }` before any request | `@webmcp` `@negative` `@ui` |
| WBM-04 | `rolnopol.marketplace.buyOffer` | Confirmation dialog; cancel → `user_cancelled` | `@webmcp` `@ui` |
| WBM-05 | Tool inspection | No passwords, 2FA, cards, CVV, tokens, API keys | `@webmcp` `@security` `@ui` |
| WBM-06 | `rolnopol.auth.loginAsDemo` | Logs in with demo account; inactive when already logged in | `@webmcp` `@ui` |

## RBAC

| ID | Test | Expected | Tags |
| --- | --- | --- | --- |
| RBAC-01 | Farmer → admin pages/endpoints | Access denied | `@rbac` `@security` `@negative` `@api` |
| RBAC-02 | Data isolation | User sees only own data | `@rbac` `@security` `@api` |

## Documentation pages

| ID | Test | Expected | Tags |
| --- | --- | --- | --- |
| DOC-01 | `/docs.html` loads | 200, title "Documentation - Rolnopol", H1 heading visible, no console errors | `@docs` `@smoke` `@ui` |
| DOC-02 | `/swagger.html` loads | 200, title "Rolnopol - Swagger", Swagger UI iframe visible, no console errors | `@docs` `@smoke` `@ui` |

## Criteria

- **Entry:** app on :3000, demo accounts seeded, flags set
- **Exit:** AUTH/MKT/FIN/FARM pass; error codes and messages match documentation; no critical defects
- **Smoke run:** `npx playwright test --grep "@smoke"` must pass before any release

## Risks

- Plain-text passwords, non-httpOnly cookies — demo only
- Flags change API responses (404 vs 401 vs redirect) — set before testing
- `SYNTHETIC_TOKEN` from env; without it verification impossible
- Survival: outcome reported by client, server only range-checks values