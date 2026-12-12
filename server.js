/**
 * Minimal static server for the local testing site.
 * Serves a small set of stub pages so Playwright tests can run without the real app.
 */
const http = require('http');

const host = process.env.HOST ?? 'localhost';
const port = Number(process.env.PORT ?? 3000);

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
  '/': page('Rolnopol ATF', 'Rolnopol ATF'),
  '/index.html': page('Rolnopol ATF', 'Rolnopol ATF'),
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
