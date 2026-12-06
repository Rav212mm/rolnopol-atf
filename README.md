# rolnopol-atf

Playwright end-to-end test suite for the local “Rolnopol ATF” testing site.

## Requirements

- Node.js 18+
- Playwright browsers: `npx playwright install chromium`

## Run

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

To run the site manually:

```bash
npm start             # http://localhost:3100
```

## Port / baseURL

The default port is **3100** (the real Rolnopol app uses 3000). Host and port are
configured in one place and shared by the server and the tests:

| Variable    | Default                | Used by                        |
| ----------- | ---------------------- | ------------------------------ |
| `HOST`      | `localhost`            | `server.js`, `playwright`      |
| `PORT`      | `3100`                 | `server.js`, `playwright`      |
| `BASE_URL`  | `http://$HOST:$PORT`   | `playwright` (`use.baseURL`)   |

Example — run everything on another port:

```bash
PORT=3200 npm test
```
