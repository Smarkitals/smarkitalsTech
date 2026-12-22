// Local test double for the inquiry endpoint. Never deploy. Usage: node scripts/mock-inquiry.mjs
// POST body with message containing "FAIL" returns a delivery failure, to exercise error states.
import { createServer } from 'node:http';
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
createServer((req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  let raw = '';
  req.on('data', (c) => (raw += c));
  req.on('end', () => {
    const d = JSON.parse(raw || '{}');
    const fail = String(d.message || '').includes('FAIL');
    console.log('inquiry received → route:', d.route, '| interest:', d.interest, '| fields:', Object.keys(d).join(','));
    setTimeout(() => {
      res.writeHead(fail ? 502 : 200, { 'Content-Type': 'application/json', ...cors });
      res.end(JSON.stringify(fail ? { ok: false, error: 'delivery_failed' } : { ok: true, route: d.route }));
    }, 600);
  });
}).listen(8787, () => console.log('mock inquiry endpoint on http://localhost:8787/api/inquiry'));
