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

const pages = {
  '/': page('Rolnopol ATF', 'Rolnopol ATF'),
  '/index.html': page('Rolnopol ATF', 'Rolnopol ATF'),
  '/login.html': page('Rolnopol ATF — Login', 'Login'),
  '/register.html': page('Rolnopol ATF — Register', 'Register'),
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
