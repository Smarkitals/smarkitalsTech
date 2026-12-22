/**
 * POST /api/inquiry — Cloudflare Pages Function (reference implementation).
 *
 * Validates the inquiry, applies spam checks, routes it to the approved recipient for the
 * chosen entity and sends it by email through Resend. Returns { ok: true } ONLY after the
 * email provider accepts the message; the site shows success only on that response.
 *
 * Environment (Pages → Settings → Environment variables; never PUBLIC_):
 *   RESEND_API_KEY, INQUIRY_FROM, INQUIRY_TO_TECHNOLOGIES,
 *   INQUIRY_TO_STRATEGIST (optional; advisory inquiries fall back to the Technologies inbox),
 *   TURNSTILE_SECRET_KEY (optional), ALLOWED_ORIGIN
 *
 * Foundation inquiries are never accepted here; the form sends people to its official website.
 *
 * Personal data is not logged. Analytics events never include form contents.
 */

const ROUTES = {
  technologies: { env: 'INQUIRY_TO_TECHNOLOGIES', name: 'Smarkitals Technologies India Pvt. Ltd.' },
  strategist: { env: 'INQUIRY_TO_STRATEGIST', name: 'Smarkitals Strategist LLP' },
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const json = (status, body, origin) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      ...(origin ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : {}),
    },
  });

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export async function onRequestOptions({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin !== env.ALLOWED_ORIGIN) return new Response(null, { status: 403 });
  return new Response(null, {
    status: 204,
    headers: { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' },
  });
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (env.ALLOWED_ORIGIN && origin && origin !== env.ALLOWED_ORIGIN) return json(403, { ok: false, error: 'forbidden' });

  let d;
  try {
    d = await request.json();
  } catch {
    return json(400, { ok: false, error: 'validation' }, origin);
  }

  // Spam checks: honeypot, minimum fill time, optional Turnstile.
  if (d.website || Number(d.elapsedMs || 0) < 2500) return json(400, { ok: false, error: 'spam' }, origin);
  if (env.TURNSTILE_SECRET_KEY) {
    const form = new FormData();
    form.append('secret', env.TURNSTILE_SECRET_KEY);
    form.append('response', String(d.turnstileToken || ''));
    form.append('remoteip', request.headers.get('CF-Connecting-IP') || '');
    const ts = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form }).then((r) => r.json()).catch(() => ({}));
    if (!ts.success) return json(400, { ok: false, error: 'spam' }, origin);
  }

  // Validation (mirrors the client).
  const name = String(d.name || '').trim().slice(0, 120);
  const email = String(d.email || '').trim().slice(0, 200);
  const phone = String(d.phone || '').trim().slice(0, 30);
  const organisation = String(d.organisation || '').trim().slice(0, 160);
  const interest = String(d.interest || '').trim().slice(0, 80);
  const message = String(d.message || '').trim().slice(0, 4000);
  const page = String(d.page || '').slice(0, 200);
  if (!name || !EMAIL_RE.test(email) || !organisation || !interest || message.length < 20) {
    return json(400, { ok: false, error: 'validation' }, origin);
  }

  // Routing: only known routes. Advisory inquiries fall back to the Technologies inbox.
  const routeKey = ROUTES[d.route] ? d.route : 'technologies';
  const route = ROUTES[routeKey];
  const to = env[route.env] || env.INQUIRY_TO_TECHNOLOGIES;
  if (!to) return json(503, { ok: false, error: 'not_configured' }, origin);
  if (!env.RESEND_API_KEY || !env.INQUIRY_FROM) return json(503, { ok: false, error: 'not_configured' }, origin);

  const subject = `New inquiry: ${interest} — ${organisation}`;
  const html = `
    <h2>New website inquiry for ${esc(route.name)}</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      <tr><td><b>Name</b></td><td>${esc(name)}</td></tr>
      <tr><td><b>Email</b></td><td>${esc(email)}</td></tr>
      <tr><td><b>Phone</b></td><td>${esc(phone || '—')}</td></tr>
      <tr><td><b>Organisation</b></td><td>${esc(organisation)}</td></tr>
      <tr><td><b>Interest</b></td><td>${esc(interest)}</td></tr>
      <tr><td><b>Submitted from</b></td><td>${esc(page)}</td></tr>
    </table>
    <p style="white-space:pre-wrap">${esc(message)}</p>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.INQUIRY_FROM, to: to.split(',').map((s) => s.trim()), reply_to: email, subject, html }),
  }).catch(() => null);

  if (!res || !res.ok) return json(502, { ok: false, error: 'delivery_failed' }, origin);
  return json(200, { ok: true, route: routeKey }, origin);
}
