/**
 * Minimal static server for the local testing site.
 * Serves a small set of stub pages so Playwright tests can run without the real app.
 */
const http = require('http');

const host = process.env.HOST ?? 'localhost';
const port = Number(process.env.PORT ?? 3000);

const homePage = `<!doctype html>
<html lang="pl">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Rolnopol pomaga wygodnie zarządzać gospodarstwem, uprawami i finansami.">
    <title>Rolnopol</title>
    <style>
      :root {
        color-scheme: light;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        color: #17231b;
        background: #f7f8f4;
        font-synthesis: none;
        text-rendering: optimizeLegibility;
        -webkit-font-smoothing: antialiased;
        --green: #2f7048;
        --green-dark: #1c4930;
        --muted: #647168;
      }

      * { box-sizing: border-box; }
      body { margin: 0; }
      a { color: inherit; text-decoration: none; }
      .site-header { background: #fff; border-bottom: 1px solid #e8ece6; }
      .header-inner, main, .site-footer { width: min(1120px, calc(100% - 48px)); margin: 0 auto; }
      .header-inner { min-height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 28px; }
      .brand { display: inline-flex; align-items: center; gap: 10px; font-size: 20px; font-weight: 750; letter-spacing: -.04em; }
      .brand-mark { display: grid; width: 36px; height: 36px; place-items: center; border-radius: 12px; color: white; background: var(--green); }
      .main-title { color: var(--green-dark); }
      .main-nav { display: flex; align-items: center; gap: 28px; color: #526057; font-size: 14px; font-weight: 550; }
      .main-nav a:hover, .text-link:hover { color: var(--green); }
      .header-actions, .hero-actions { display: flex; align-items: center; gap: 12px; }
      .button { display: inline-flex; min-height: 44px; align-items: center; justify-content: center; padding: 0 18px; border: 1px solid transparent; border-radius: 10px; font-size: 14px; font-weight: 650; transition: background .15s ease, transform .15s ease; }
      .button:hover { transform: translateY(-1px); }
      .button-primary { color: #fff; background: var(--green); }
      .button-primary:hover { background: var(--green-dark); }
      .button-secondary { border-color: #dce4dc; background: #fff; }
      .button-secondary:hover { background: #f3f6f1; }
      .hero { display: grid; grid-template-columns: 1.05fr .95fr; align-items: center; gap: 64px; padding: 88px 0 84px; }
      .eyebrow { display: inline-flex; align-items: center; gap: 8px; color: var(--green); font-size: 13px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
      .eyebrow-dot { width: 8px; height: 8px; border-radius: 50%; background: #77aa69; }
      h1 { max-width: 600px; margin: 18px 0; font-size: clamp(42px, 5vw, 62px); line-height: 1.06; letter-spacing: -.055em; }
      .hero-copy { max-width: 540px; margin: 0; color: var(--muted); font-size: 18px; line-height: 1.7; }
      .hero-actions { margin-top: 30px; }
      .hero-note { margin-top: 16px; color: #738077; font-size: 13px; }
      .preview { position: relative; padding: 18px; border: 1px solid #e5e9e2; border-radius: 20px; background: #fff; box-shadow: 0 24px 70px #294b3015; }
      .preview-top { display: flex; align-items: center; justify-content: space-between; padding: 5px 4px 18px; }
      .preview-title { font-size: 15px; font-weight: 700; }
      .preview-label { color: #738077; font-size: 12px; }
      .preview-status { display: inline-flex; align-items: center; gap: 6px; padding: 6px 9px; border-radius: 20px; color: #39724b; background: #edf5ed; font-size: 11px; font-weight: 650; }
      .preview-status::before { width: 6px; height: 6px; border-radius: 50%; background: #69a36d; content: ""; }
      .preview-map { position: relative; display: grid; min-height: 205px; place-items: center; overflow: hidden; border-radius: 13px; background: #edf2e8; }
      .field { position: absolute; border: 2px solid #fff9; border-radius: 48% 52% 39% 61% / 46% 41% 59% 54%; transform: rotate(-18deg); }
      .field-one { width: 205px; height: 92px; background: #8daf77; left: 13%; top: 20%; }
      .field-two { width: 190px; height: 100px; background: #c4cf8a; right: 7%; top: 17%; transform: rotate(22deg); }
      .field-three { width: 240px; height: 110px; background: #6f9c68; left: 29%; bottom: -19%; transform: rotate(14deg); }
      .map-road { position: absolute; width: 120%; height: 18px; left: -10%; top: 53%; border: 4px solid #fff; border-right: 0; border-left: 0; background: #d8d8c8; transform: rotate(-14deg); }
      .map-pin { position: relative; z-index: 1; display: grid; width: 38px; height: 38px; place-items: center; border: 4px solid #fff; border-radius: 50% 50% 50% 0; color: #fff; background: var(--green-dark); box-shadow: 0 5px 14px #18371f44; transform: rotate(-45deg); }
      .map-pin span { transform: rotate(45deg); }
      .preview-bottom { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; padding-top: 14px; }
      .preview-metric { padding: 12px; border: 1px solid #edf0eb; border-radius: 11px; }
      .preview-metric strong { display: block; color: #35443a; font-size: 13px; }
      .preview-metric span { display: block; margin-top: 4px; color: #7a857c; font-size: 11px; }
      .features { padding: 70px 0 82px; border-top: 1px solid #e8ece6; }
      .section-heading { max-width: 610px; margin-bottom: 30px; }
      .section-heading h2 { margin: 10px 0; font-size: clamp(28px, 3vw, 38px); letter-spacing: -.04em; }
      .section-heading p { margin: 0; color: var(--muted); line-height: 1.7; }
      .feature-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
      .feature-card { min-height: 190px; padding: 22px; border: 1px solid #e6eae4; border-radius: 14px; background: #fff; }
      .feature-icon { display: grid; width: 40px; height: 40px; place-items: center; border-radius: 12px; color: var(--green); background: #eff5ed; font-size: 20px; }
      .feature-card h3 { margin: 19px 0 8px; font-size: 16px; }
      .feature-card p { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.6; }
      .cta { display: flex; align-items: center; justify-content: space-between; gap: 24px; margin: 0 0 72px; padding: 32px; border-radius: 18px; color: #fff; background: var(--green-dark); }
      .cta h2 { margin: 0 0 8px; font-size: 24px; letter-spacing: -.03em; }
      .cta p { margin: 0; color: #d3e2d5; font-size: 14px; }
      .cta .button { flex: 0 0 auto; color: var(--green-dark); background: #fff; }
      .site-footer { display: flex; justify-content: space-between; gap: 20px; padding: 22px 0 28px; border-top: 1px solid #e8ece6; color: #778179; font-size: 13px; }
      .footer-links { display: flex; gap: 20px; }

      @media (max-width: 800px) {
        .main-nav { display: none; }
        .hero { grid-template-columns: 1fr; gap: 42px; padding: 62px 0; }
        .hero-copy { font-size: 16px; }
        .feature-grid { grid-template-columns: repeat(2, 1fr); }
      }
      @media (max-width: 520px) {
        .header-inner, main, .site-footer { width: min(100% - 32px, 1120px); }
        .header-inner { min-height: 68px; }
        .header-actions .button-secondary { display: none; }
        .header-actions .button { min-height: 40px; padding: 0 12px; }
        .hero { padding: 48px 0; }
        h1 { font-size: 42px; }
        .hero-actions { align-items: stretch; flex-direction: column; }
        .preview { padding: 12px; }
        .preview-map { min-height: 170px; }
        .preview-bottom { gap: 6px; }
        .preview-metric { padding: 9px 7px; }
        .preview-metric strong { font-size: 11px; }
        .preview-metric span { font-size: 10px; }
        .features { padding: 52px 0; }
        .feature-grid { grid-template-columns: 1fr; }
        .feature-card { min-height: auto; }
        .cta { align-items: flex-start; flex-direction: column; padding: 25px; }
        .site-footer { align-items: flex-start; flex-direction: column; }
      }
    </style>
  </head>
  <body>
    <header class="site-header" id="home-legacy-header">
      <div class="header-inner">
        <a class="brand" href="/" aria-label="Rolnopol — strona główna">
          <span class="brand-mark" aria-hidden="true">R</span>
          <span class="main-title">Rolnopol</span>
        </a>
        <nav class="main-nav" aria-label="Nawigacja główna">
          <a href="#funkcje">Możliwości</a>
          <a href="#jak-zaczac">Jak zacząć</a>
        </nav>
        <div class="header-actions">
          <a class="button button-secondary" href="/login.html">Zaloguj się</a>
          <a class="button button-primary" href="/register.html">Załóż konto</a>
        </div>
      </div>
    </header>

    <main>
      <section class="hero" aria-labelledby="hero-heading">
        <div>
          <div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>Twoje gospodarstwo w dobrych rękach</div>
          <h1 id="hero-heading">Zarządzaj gospodarstwem z jednego miejsca.</h1>
          <p class="hero-copy">Uporządkuj informacje o polach, uprawach i codziennych zadaniach. Rolnopol pomaga mieć najważniejsze sprawy gospodarstwa zawsze pod ręką.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="/register.html">Rozpocznij za darmo <span aria-hidden="true">&nbsp;→</span></a>
            <a class="button button-secondary" href="#funkcje">Poznaj możliwości</a>
          </div>
          <p class="hero-note">Prosty start. Czytelny obraz całego gospodarstwa.</p>
        </div>

        <div class="preview" aria-label="Poglądowy widok gospodarstwa">
          <div class="preview-top">
            <div>
              <div class="preview-title">Twoje gospodarstwo</div>
              <div class="preview-label">Podgląd demonstracyjny</div>
            </div>
            <span class="preview-status">Widok mapy</span>
          </div>
          <div class="preview-map" aria-hidden="true">
            <div class="field field-one"></div>
            <div class="field field-two"></div>
            <div class="field field-three"></div>
            <div class="map-road"></div>
            <div class="map-pin"><span>⌖</span></div>
          </div>
          <div class="preview-bottom">
            <div class="preview-metric"><strong>Pola</strong><span>ewidencja działek</span></div>
            <div class="preview-metric"><strong>Uprawy</strong><span>planowanie sezonu</span></div>
            <div class="preview-metric"><strong>Zadania</strong><span>praca pod kontrolą</span></div>
          </div>
        </div>
      </section>

      <section class="features" id="funkcje" aria-labelledby="features-heading">
        <div class="section-heading">
          <div class="eyebrow">Wszystko, czego potrzebujesz</div>
          <h2 id="features-heading">Mniej rozproszonych notatek. Więcej kontroli.</h2>
          <p>Zbieraj kluczowe informacje w jednym miejscu i łatwiej planuj codzienną pracę.</p>
        </div>
        <div class="feature-grid">
          <article class="feature-card">
            <div class="feature-icon" aria-hidden="true">⌖</div>
            <h3>Pola i działki</h3>
            <p>Trzymaj ewidencję gruntów i najważniejsze informacje o działkach pod ręką.</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon" aria-hidden="true">✳</div>
            <h3>Uprawy i sezon</h3>
            <p>Planuj uprawy i porządkuj prace w rytmie kolejnych etapów sezonu.</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon" aria-hidden="true">▤</div>
            <h3>Finanse</h3>
            <p>Zapisuj koszty i przychody, aby łatwiej ocenić sytuację gospodarstwa.</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon" aria-hidden="true">✓</div>
            <h3>Codzienne zadania</h3>
            <p>Organizuj obowiązki i nie trać z oczu tego, co wymaga Twojej uwagi.</p>
          </article>
        </div>
      </section>

      <section class="cta" id="jak-zaczac" aria-labelledby="cta-heading">
        <div>
          <h2 id="cta-heading">Zacznij od uporządkowania swojego gospodarstwa.</h2>
          <p>Utwórz konto i sprawdź, jak może wyglądać praca z Rolnopolem.</p>
        </div>
        <a class="button" href="/register.html">Utwórz konto <span aria-hidden="true">&nbsp;→</span></a>
      </section>
    </main>

    <footer class="site-footer">
      <span>© 2026 Rolnopol. Narzędzia dla nowoczesnego gospodarstwa.</span>
      <div class="footer-links">
        <a class="text-link" href="/login.html">Logowanie</a>
        <a class="text-link" href="/register.html">Rejestracja</a>
      </div>
    </footer>
  </body>
</html>`;

const page = (title, heading) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
  </head>
  <body>
    <h1>${heading}</h1>
  </body>
</html>`;

const loginPage = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Login - Rolnopol</title>
  </head>
  <body>
    <h1>Login</h1>
    <div data-testid="login-container">
      <h2>Login to Your User Account</h2>
      <form data-testid="login-form">
        <label for="email">Email</label>
        <input type="email" id="email" data-testid="email-input" required placeholder="Enter your email">
        <label for="password">Password</label>
        <input type="password" id="password" data-testid="password-input" required placeholder="Enter your password">
        <button type="submit" data-testid="login-submit-btn">Login</button>
      </form>
      <p>Don't have an account? <a href="/register.html" data-testid="register-link">Register here</a></p>
    </div>
  </body>
</html>`;

const registerPage = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Register - Rolnopol</title>
  </head>
  <body>
    <h1>Register</h1>
    <div data-testid="register-container">
      <h2>Create Your User Account</h2>
      <form data-testid="register-form">
        <label for="email">Email</label>
        <input type="email" id="email" data-testid="email-input" required placeholder="Enter your email (e.g., john@example.com)">
        <label for="displayName">Display Name (optional)</label>
        <input type="text" id="displayName" data-testid="display-name-input" placeholder="Enter your display name (e.g., John Doe)">
        <label for="password">Password</label>
        <input type="password" id="password" data-testid="password-input" required placeholder="Enter your password">
        <button type="submit" data-testid="register-submit-btn">Create Account</button>
      </form>
      <p>Already have an account? <a href="/login.html" data-testid="login-link">Login here</a></p>
    </div>
  </body>
</html>`;

const pages = {
  '/': homePage,
  '/index.html': homePage,
  '/login.html': loginPage,
  '/register.html': registerPage,
};

const server = http.createServer((request, response) => {
  const pathname = (request.url ?? '/').split('?')[0].split('#')[0];

  const html = pages[pathname];
  if (html) {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(html);
    return;
  }

  response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  response.end('Not found');
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(
      `Port ${port} is already in use. Stop the other process or pick another port, e.g. PORT=3200 npm start.`
    );
    process.exit(1);
  }
  throw error;
});

server.listen(port, host, () => {
  console.log(`Testing site available at http://${host}:${port}`);
});
