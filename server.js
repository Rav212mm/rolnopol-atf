const http = require('http');

const host = process.env.HOST ?? 'localhost';
const port = Number(process.env.PORT ?? 3100);

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Rolnopol ATF</title>
  </head>
  <body>
    <h1>Rolnopol ATF</h1>
  </body>
</html>`;

const server = http.createServer((request, response) => {
  // Ignore query string / hash so "/?x=1" still serves the test page.
  const pathname = (request.url ?? '/').split('?')[0].split('#')[0];

  if (pathname === '/' || pathname === '/index.html') {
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
