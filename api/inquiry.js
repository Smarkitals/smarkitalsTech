/**
 * POST /api/inquiry/ — Vercel Function.
 *
 * Validates the inquiry, applies spam checks, routes it to the approved recipient and sends it
 * by email through Resend. Returns { ok: true } ONLY after Resend accepts the message; the site
 * shows success only on that response.
 *
 * Environment (Vercel → Settings → Environment Variables; never PUBLIC_):
 *   RESEND_API_KEY, INQUIRY_FROM, INQUIRY_TO_TECHNOLOGIES   required
 *   INQUIRY_TO_STRATEGIST   optional; advisory inquiries otherwise go to the Technologies inbox
 *   TURNSTILE_SECRET_KEY    optional
 *
 * Only pages on the same host may post here. Foundation inquiries are refused; the form sends
 * people to its official website. Personal data is never logged.
 */

const ROUTES = {
  technologies: { env: 'INQUIRY_TO_TECHNOLOGIES', name: 'Smarkitals Technologies India Pvt. Ltd.' },
  strategist: { env: 'INQUIRY_TO_STRATEGIST', name: 'Smarkitals Strategist LLP' },
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\-\s\d]{7,30}$/;
const INTEREST_RE = /^[a-z0-9-]{1,80}$/;
const MAX_BODY = 20_000;
const TIMEOUT_MS = 8_000;

const json = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const fail = (status, error) => json(status, { ok: false, error });
const line = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function sameHost(request) {
  try {
    const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || new URL(request.url).host;
    return new URL(request.headers.get('origin')).host === host;
  } catch {
    return false;
  }
}

async function passesTurnstile(token, secret) {
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: String(token || '') }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return (await res.json()).success === true;
  } catch {
    return false;
  }
}

export async function POST(request) {
  const env = process.env;
  if (!sameHost(request)) return fail(403, 'forbidden');

  let d;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return fail(413, 'validation');
    d = JSON.parse(raw);
  } catch {
    return fail(400, 'validation');
  }
  if (!d || typeof d !== 'object') return fail(400, 'validation');

  // Spam checks: honeypot, minimum fill time.
  if (d.website || !(Number(d.elapsedMs) >= 2500)) return fail(400, 'spam');

  // Validation (mirrors the client).
  const name = line(d.name, 120);
  const email = line(d.email, 200);
  const phone = line(d.phone, 30);
  const organisation = line(d.organisation, 160);
  const interest = line(d.interest, 80);
  const page = line(d.page, 200);
  const message = String(d.message ?? '').trim().slice(0, 4000);
  if (!name || !EMAIL_RE.test(email) || (phone && !PHONE_RE.test(phone)) || !organisation || !INTEREST_RE.test(interest) || message.length < 20) {
    return fail(400, 'validation');
  }
  if (interest === 'foundation') return fail(400, 'validation');

  // The route is decided here from the chosen interest, not taken from the browser.
  const routeKey = interest === 'advisory' ? 'strategist' : 'technologies';
  const route = ROUTES[routeKey];
  const to = (env[route.env] || env.INQUIRY_TO_TECHNOLOGIES || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (!to.length || !env.RESEND_API_KEY || !env.INQUIRY_FROM) return fail(503, 'not_configured');

  if (env.TURNSTILE_SECRET_KEY && !(await passesTurnstile(d.turnstileToken, env.TURNSTILE_SECRET_KEY))) return fail(400, 'spam');

  const rows = [['Name', name], ['Email', email], ['Phone', phone || '—'], ['Organisation', organisation], ['Interest', interest], ['Submitted from', page || '—']];
  const heading = `New website inquiry for ${route.name}`;
  const text = `${heading}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${message}\n`;
  const html = `<h2>${esc(heading)}</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join('')}</table>
<p style="white-space:pre-wrap">${esc(message)}</p>`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.INQUIRY_FROM, to, reply_to: email, subject: `New inquiry: ${interest} — ${organisation}`, html, text }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      console.error('Inquiry not delivered: Resend status', res.status);
      return fail(502, 'delivery_failed');
    }
  } catch (err) {
    console.error('Inquiry not delivered:', err?.name);
    return fail(502, 'delivery_failed');
  }
  // Report who actually received it: without a Strategist inbox, that is Technologies.
  return json(200, { ok: true, route: env[route.env] ? routeKey : 'technologies' });
}
