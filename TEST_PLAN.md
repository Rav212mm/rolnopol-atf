# Rolnopol ATF — Test Plan

Source: `http://localhost:3000/docs.html` (`GET /api/v1/documentation`).

## Setup

- App: `http://localhost:3000`, API: `/api/v1/`, Chromium (Playwright)
- Demo accounts: `demo@example.com`/`demo123`, `test@example.com`/`brownPass123`, `emptyuser@rolnopol.demo.pl`/`demoPass123` (no data)
- Set feature flags explicitly before flag-dependent tests

## Auth

| ID | Test | Expected |
| --- | --- | --- |
| AUTH-01 | Register (unique email) | Account created, auto-login, redirect to dashboard |
| AUTH-02 | Login (valid credentials) | Cookies `rolnopolToken` + `rolnopolLoginTime`, redirect to `/profile.html` |
| AUTH-03 | Login (wrong password) | 401 "Invalid credentials" |
| AUTH-04 | Register (existing email) | 409 "User with this email already exists" |
| AUTH-05 | Register (invalid data) | 400 "Validation failed: ..." |
| AUTH-06 | Login (deactivated account) | 401 "Account is deactivated" |
| AUTH-07 | Logout | Cookies cleared, session invalidated |
| AUTH-08 | Session | Expiration: user 24 h, admin 1 h |
| AUTH-09 | Login rate limit | Throttled after repeated failed attempts |

## Farm

| ID | Test | Expected |
| --- | --- | --- |
| FARM-01 | Add field (name, area) | Visible in farm overview |
| FARM-02 | Add animals, assign to field | Visible under the field |
| FARM-03 | Add staff, create assignment | Staff assigned to field |
| FARM-04 | Edit/remove resource | Changes reflected in farm data |

## Marketplace

| ID | Test | Expected |
| --- | --- | --- |
| MKT-01 | Offer on unassigned asset | Status `active`, visible to others |
| MKT-02 | Offer on assigned asset | Status `unavailable` |
| MKT-03 | Buy offer | Balances updated, ownership transferred, status `sold`, transactions on both sides |
| MKT-04 | Buy own offer | Blocked |
| MKT-05 | Buy without funds (1000 ROL, balance 420) | Blocked: "Insufficient funds: overdraft is not allowed." |
| MKT-06 | Cancel offer | Status `cancelled`, no transaction |

## Finance

| ID | Test | Expected |
| --- | --- | --- |
| FIN-01 | Balance and history | Displayed correctly |
| FIN-02 | Balance after purchase | Buyer expense + seller income |
| FIN-03 | Transfer funds | Both balances updated, transaction recorded |
| FIN-04 | Transfer without funds | Blocked (no overdraft) |

## Alerts (flags)

| ID | Test | Expected |
| --- | --- | --- |
| ALR-01 | `/alerts.html` with `alertsEnabled` on | Alerts listed, nav link visible |
| ALR-02 | `GET /alerts` with `alertsEnabled` off | 404 |
| ALR-03 | `/alerts`, `/alerts/history`, `/alerts/upcoming` | 200, public (no login) |
| ALR-04 | Severity filter (`alertsSeverityFilterEnabled`) | Filters; hidden and cleared when off |
| ALR-05 | `/alerts/celebration-events` | Only with `alertsEnabled` + `celebrationEventsEnabled` |
| ALR-06 | `POST /alerts-chat/messages` | Only with `alertsEnabled` + `alertsAiAssistantEnabled` |

## Contact form

| ID | Test | Expected |
| --- | --- | --- |
| CON-01 | Submit on `/contact.html` | `POST /api/contact` OK, confirmation shown |
| CON-02 | Flag off | "contact unavailable" notice, API 404 |

## Map

| ID | Test | Expected |
| --- | --- | --- |
| MAP-01 | `/map`, `/map/fieldsmap`, `/map/districts` (logged in) | 200 |
| MAP-02 | Same endpoints without session | Rejected (login required) |

## Survival (flags)

| ID | Test | Expected |
| --- | --- | --- |
| SUR-01 | Flag off (page and API) | 404 — checked before auth |
| SUR-02 | Flag on, no session | Page → redirect to `/login.html`; API → 401 |
| SUR-03 | Only `x-api-key` | 401 |
| SUR-04 | `POST /survival/sessions` | Session created, server issues seed |
| SUR-05 | Snapshot (PUT) | Saved ≤256 KB, resumable |
| SUR-06 | Close session (PATCH: won/lost/abandoned) | Status recorded; one open expedition per player |
| SUR-07 | `/survival/scoreboard`, `/survival/progress` | League table, streak, unlocked scenarios |
| SUR-08 | Out-of-range values (days, health) | Rejected |

## Synthetic monitoring

| ID | Test | Expected |
| --- | --- | --- |
| SYN-01 | No headers | No `X-Synthetic-Traffic` |
| SYN-02 | `X-Synthetic-Test: true` | `X-Synthetic-Traffic: synthetic` |
| SYN-03 | `X-Synthetic-Token: <SYNTHETIC_TOKEN>` | `synthetic_verified`, `X-Synthetic-Verified: true`, general rate limit skipped |
| SYN-04 | Wrong token | Label `synthetic` only, never rejected |

## WebMCP

| ID | Test | Expected |
| --- | --- | --- |
| WBM-01 | `webMcpEnabled` + login → `document.modelContext.getTools()` | `rolnopol.*` tools registered per page |
| WBM-02 | Expired session | `{ ok: false, error: 'not_authenticated' }`, no redirect |
| WBM-03 | Invalid arguments | `{ ok: false, error: 'invalid_input', details: [...] }` before any request |
| WBM-04 | `rolnopol.marketplace.buyOffer` | Confirmation dialog; cancel → `user_cancelled` |
| WBM-05 | Tool inspection | No passwords, 2FA, cards, CVV, tokens, API keys |
| WBM-06 | `rolnopol.auth.loginAsDemo` | Logs in with demo account; inactive when already logged in |

## RBAC

| ID | Test | Expected |
| --- | --- | --- |
| RBAC-01 | Farmer → admin pages/endpoints | Access denied |
| RBAC-02 | Data isolation | User sees only own data |

## Criteria

- **Entry:** app on :3000, demo accounts seeded, flags set
- **Exit:** AUTH/MKT/FIN/FARM pass; error codes and messages match documentation; no critical defects

## Risks

- Plain-text passwords, non-httpOnly cookies — demo only
- Flags change API responses (404 vs 401 vs redirect) — set before testing
- `SYNTHETIC_TOKEN` from env; without it verification impossible
- Survival: outcome reported by client, server only range-checks values