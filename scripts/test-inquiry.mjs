// Tests api/inquiry.js with the email provider stubbed; nothing is sent. Usage: npm run test:inquiry
import assert from 'node:assert/strict';
import { POST } from '../api/inquiry.js';

let sent = [], mode = 'ok', human = true;
globalThis.fetch = async (url, init) => {
  if (String(url).includes('siteverify')) return Response.json({ success: human });
  assert.equal(String(url), 'https://api.resend.com/emails');
  if (mode === 'down') throw new TypeError('network');
  sent.push(JSON.parse(init.body));
  return Response.json({}, { status: mode === 'reject' ? 422 : 200 });
};
console.error = () => {};

const configure = (extra = {}) => {
  for (const k of ['RESEND_API_KEY', 'INQUIRY_FROM', 'INQUIRY_TO_TECHNOLOGIES', 'INQUIRY_TO_STRATEGIST', 'TURNSTILE_SECRET_KEY']) delete process.env[k];
  Object.assign(process.env, { RESEND_API_KEY: 'test', INQUIRY_FROM: 'Site <site@example.test>', INQUIRY_TO_TECHNOLOGIES: 'tech@example.test', ...extra });
};
const good = { name: 'Test Person', email: 'person@example.test', phone: '', organisation: 'Example Co', interest: 'erp-implementation', message: 'We need help with <b>stock</b> & invoicing.', elapsedMs: '9000', page: '/contact/' };
const post = async (over = {}, headers = {}, raw) => {
  sent = [];
  const res = await POST(new Request('https://site.test/api/inquiry/', { method: 'POST', headers: { origin: 'https://site.test', ...headers }, body: raw ?? JSON.stringify({ ...good, ...over }) }));
  return [res.status, await res.json()];
};
const check = async (label, [status, error], ...args) => {
  const [s, b] = await post(...args);
  assert.equal(s, status, label);
  if (error) { assert.equal(b.error, error, label); assert.equal(b.ok, false, label); } else assert.equal(b.ok, true, label);
  console.log('ok -', label);
  return b;
};

configure();
await check('delivers to Technologies', [200]);
assert.deepEqual(sent[0].to, ['tech@example.test']);
assert.equal(sent[0].reply_to, good.email);
assert.ok(sent[0].html.includes('&lt;b&gt;stock') && !sent[0].html.includes('<b>stock'));
assert.equal((await check('advisory falls back to Technologies', [200], { interest: 'advisory' })).route, 'technologies');
assert.deepEqual(sent[0].to, ['tech@example.test']);
configure({ INQUIRY_TO_STRATEGIST: 'a@example.test, b@example.test' });
assert.equal((await check('advisory goes to Strategist', [200], { interest: 'advisory', route: 'technologies' })).route, 'strategist');
assert.deepEqual(sent[0].to, ['a@example.test', 'b@example.test']);
configure();
await check('line breaks cannot reach the subject', [200], { organisation: 'A\r\nBcc: x@example.test' });
assert.ok(!/[\r\n]/.test(sent[0].subject));

for (const [label, over] of Object.entries({
  'missing name': { name: ' ' }, 'bad email': { email: 'nope' }, 'bad phone': { phone: 'abc' }, 'missing organisation': { organisation: '' },
  'missing interest': { interest: '' }, 'short message': { message: 'hi' }, 'Foundation inquiry': { interest: 'foundation' },
})) { await check(`refuses ${label}`, [400, 'validation'], over); assert.equal(sent.length, 0); }
await check('refuses honeypot', [400, 'spam'], { website: 'x' });
await check('refuses instant submit', [400, 'spam'], { elapsedMs: '10' });
await check('refuses missing timing', [400, 'spam'], { elapsedMs: 'x' });
await check('refuses broken JSON', [400, 'validation'], {}, {}, '{');
await check('refuses null body', [400, 'validation'], {}, {}, 'null');
await check('refuses oversized body', [413, 'validation'], { message: 'x'.repeat(30000) });
await check('refuses other sites', [403, 'forbidden'], {}, { origin: 'https://evil.test' });

mode = 'reject'; await check('reports provider rejection', [502, 'delivery_failed']);
mode = 'down'; await check('reports provider outage', [502, 'delivery_failed']);
mode = 'ok';
configure({ TURNSTILE_SECRET_KEY: 'test' });
await check('accepts passed Turnstile', [200]);
human = false; await check('refuses failed Turnstile', [400, 'spam']); assert.equal(sent.length, 0);
for (const k of ['RESEND_API_KEY', 'INQUIRY_FROM', 'INQUIRY_TO_TECHNOLOGIES']) {
  configure({ [k]: '' }); await check(`refuses when ${k} is missing`, [503, 'not_configured']);
}
console.log('All inquiry tests passed.');
