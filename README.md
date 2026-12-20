# rolnopol-atf

Playwright end-to-end test suite for the local “Rolnopol ATF” testing site.
The current tests cover the home page, login and registration UI, negative
authentication cases, and documentation pages. The local server provides a
static home-page preview and stub login and registration pages; it does not
implement the full application or authentication flows. Documentation page
tests skip routes the local server does not serve. The broader intended
coverage is described in the [test plan](./TEST_PLAN.md).

## Repository structure

- [`src/pages/`](./src/pages/) — Page Objects with locators and interactions.
- [`tests/`](./tests/) — Playwright test specifications.
- [`server.js`](./server.js) — minimal local server for the stub pages.
- [`playwright.config.ts`](./playwright.config.ts) — test, browser, base URL,
  reporting, and web server configuration.

See [CODING_STANDARDS.md](./CODING_STANDARDS.md) for contribution conventions
and [TEST_PLAN.md](./TEST_PLAN.md) for planned scenarios and test tags.

## Requirements

- Node.js 18+
- Playwright browsers: `npx playwright install chromium`

## Run the full Rolnopol application

The full application is a separate project, not the `server.js` in this
repository. On this machine it is located in the sibling folder
[`rolnopol-main`](../rolnopol-main/). It requires Node.js 22+.

In PowerShell, start it from its own directory:

```powershell
cd D:\Programowanie\15_AI_Framework\rolnopol-main
npm start
```

Open [http://localhost:3000](http://localhost:3000). Keep the terminal running
while using the app; press `Ctrl+C` in that terminal to stop it. If port 3000 is
already in use, stop the other server first.

To run this repository's Playwright tests against the full application, leave
it running and use another PowerShell terminal:

```powershell
cd D:\Programowanie\15_AI_Framework\rolnopol-atf
$env:BASE_URL = 'http://localhost:3000'
$env:SKIP_WEB_SERVER = 'true'
npm test
```

`SKIP_WEB_SERVER` prevents Playwright from starting the stub server. To return to
the default behavior in the same terminal, run
`Remove-Item Env:\BASE_URL, Env:\SKIP_WEB_SERVER`.

## Run the local stub and tests

```bash
npm install
npm test              # runs the suite (Playwright starts server.js itself)
npm run test:headed   # visible browser
npm run test:debug    # Playwright inspector
npm run test:report   # open the HTML report
```

`npm test` starts [server.js](./server.js) automatically through the `webServer`
entry in [playwright.config.ts](./playwright.config.ts), so no manual `npm start`
is needed. An already running server is reused locally (`reuseExistingServer`).

To run the **stub site**, not the full application, manually:

```bash
npm start             # http://localhost:3000
```

## Port / baseURL

The default port is **3000**. Host and port are
configured in one place and shared by the server and the tests:

| Variable    | Default                | Used by                        |
| ----------- | ---------------------- | ------------------------------ |
| `HOST`      | `localhost`            | `server.js`, `playwright`      |
| `PORT`      | `3000`                 | `server.js`, `playwright`      |
| `BASE_URL`  | `http://$HOST:$PORT`   | `playwright` (`use.baseURL`)   |
| `SKIP_WEB_SERVER` | unset            | Set to `true` to use an external server without starting `server.js` |

Example — run everything on another port:

```bash
PORT=3200 npm test
```

For an external application, ensure it is ready before running the tests:

```bash
BASE_URL=http://localhost:3000 SKIP_WEB_SERVER=true npm test
```

## Troubleshooting

- **Port already in use:** Stop the process using the port or choose another
  one, for example `PORT=3200 npm test` (or `PORT=3200 npm start` for the
  manual server). Outside CI, Playwright reuses a server already responding at
  the configured URL, so make sure it is the intended site.
- **Missing browser executable:** After installing dependencies, run
  `npx playwright install chromium` and retry the tests.
