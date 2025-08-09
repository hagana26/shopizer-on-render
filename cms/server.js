const http = require('http');
const { URL } = require('url');

let nextProductId = 1;
let products = [];
let nextPageId = 1;
let pages = [];

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        reject(e);
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const segments = url.pathname.split('/').filter(Boolean);

  try {
    if (segments[0] === 'products') {
      if (req.method === 'GET' && segments.length === 1) {
        return sendJson(res, 200, products);
      }
      if (req.method === 'POST' && segments.length === 1) {
        const body = await parseBody(req);
        const product = { id: nextProductId++, ...body };
        products.push(product);
        return sendJson(res, 201, product);
      }
      if (segments.length === 2) {
        const id = Number(segments[1]);
        const index = products.findIndex(p => p.id === id);
        if (index === -1) return sendJson(res, 404, { error: 'Product not found' });
        if (req.method === 'GET') return sendJson(res, 200, products[index]);
        if (req.method === 'PUT') {
          const body = await parseBody(req);
          products[index] = { ...products[index], ...body, id };
          return sendJson(res, 200, products[index]);
        }
        if (req.method === 'DELETE') {
          const removed = products.splice(index, 1)[0];
          return sendJson(res, 200, removed);
        }
      }
    }

    if (segments[0] === 'pages') {
      if (req.method === 'GET' && segments.length === 1) {
        return sendJson(res, 200, pages);
      }
      if (req.method === 'POST' && segments.length === 1) {
        const body = await parseBody(req);
        const page = { id: nextPageId++, ...body };
        pages.push(page);
        return sendJson(res, 201, page);
      }
      if (segments.length === 2) {
        const id = Number(segments[1]);
        const index = pages.findIndex(p => p.id === id);
        if (index === -1) return sendJson(res, 404, { error: 'Page not found' });
        if (req.method === 'GET') return sendJson(res, 200, pages[index]);
        if (req.method === 'PUT') {
          const body = await parseBody(req);
          pages[index] = { ...pages[index], ...body, id };
          return sendJson(res, 200, pages[index]);
        }
        if (req.method === 'DELETE') {
          const removed = pages.splice(index, 1)[0];
          return sendJson(res, 200, removed);
        }
      }
    }

    sendJson(res, 404, { error: 'Not found' });
  } catch (err) {
    sendJson(res, 500, { error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`CMS server running on port ${PORT}`);
});
