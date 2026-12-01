const http = require('http');

const port = 3000;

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

http.createServer((request, response) => {
  if (request.url === '/') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(html);
    return;
  }

  response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  response.end('Not found');
}).listen(port, 'localhost', () => {
  console.log(`Testing site available at http://localhost:${port}`);
});
