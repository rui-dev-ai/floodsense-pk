// Local test server, no Vercel login needed:   node api/_dev-server.js
// Then open http://localhost:3001/api/forecast?point=kabul_nowshera&demo=1
// (On Vercel this file is ignored because its name starts with "_".)
const http = require('http');
const path = require('path');
const fs = require('fs');

// Load ../.env (GEMINI_API_KEY etc.) for local testing. On Vercel, use Environment Variables instead.
try {
  for (const line of fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
} catch { /* no .env: fine */ }

const PORT = process.env.PORT || 3001;

http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const name = url.pathname.replace(/^\/api\//, '').replace(/[^a-z_-]/gi, '');
  const file = path.join(__dirname, `${name}.js`);
  if (!url.pathname.startsWith('/api/') || name.startsWith('_') || !fs.existsSync(file)) {
    res.statusCode = 404;
    return res.end('Not found. Try /api/forecast, /api/risk, /api/house, /api/safeplace, /api/ask');
  }
  req.query = Object.fromEntries(url.searchParams);
  require(file)(req, res);
}).listen(PORT, () => console.log(`FloodSense PK API on http://localhost:${PORT}/api/forecast?demo=1`));
