// Contact-form endpoint for valerols.github.io, as a Cloudflare Worker.
// Layers of protection, in order: origin check, size limit, per-address and global rate limits (KV),
// Cloudflare Turnstile (human check, verified server-side), honeypot, content validation.
// Accepted messages are sent as plain text by e-mail through Resend; nothing is stored except counters.
// Secrets (set in the Cloudflare dashboard or with `wrangler secret put`, never in this file):
//   TURNSTILE_SECRET, RESEND_API_KEY, TO_EMAIL

const ALLOWED_ORIGINS = ['https://valerols.github.io', 'http://localhost:4321'];
const MAX_BODY = 12 * 1024;
const PER_IP_HOUR = 3;
const PER_IP_DAY = 6;
const GLOBAL_DAY = 40;

const cors = (origin) => ({
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
  'Access-Control-Max-Age': '86400',
  Vary: 'Origin',
});
const reply = (origin, status, error) =>
  new Response(JSON.stringify(error ? { ok: false, error } : { ok: true }), {
    status,
    headers: { 'Content-Type': 'application/json', ...(origin ? cors(origin) : {}) },
  });

const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);

async function bump(kv, key, ttl) {
  const n = parseInt((await kv.get(key)) || '0', 10) + 1;
  await kv.put(key, String(n), { expirationTtl: ttl });
  return n;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = ALLOWED_ORIGINS.includes(origin);
    if (request.method === 'OPTIONS') return allowed ? new Response(null, { status: 204, headers: cors(origin) }) : new Response(null, { status: 403 });
    if (request.method !== 'POST') return reply(null, 405, 'method');
    if (!allowed) return reply(null, 403, 'origin');

    const length = parseInt(request.headers.get('Content-Length') || '0', 10);
    if (length > MAX_BODY) return reply(origin, 413, 'size');

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const hour = Math.floor(Date.now() / 3600000);
    const day = Math.floor(Date.now() / 86400000);
    if (parseInt((await env.RATE.get(`g:${day}`)) || '0', 10) >= GLOBAL_DAY) return reply(origin, 429, 'busy');
    if (
      (await bump(env.RATE, `h:${ip}:${hour}`, 7200)) > PER_IP_HOUR ||
      (await bump(env.RATE, `d:${ip}:${day}`, 172800)) > PER_IP_DAY
    ) return reply(origin, 429, 'rate');

    let form;
    try {
      const raw = await request.text();
      if (raw.length > MAX_BODY) return reply(origin, 413, 'size');
      form = await new Request('http://x', { method: 'POST', headers: { 'Content-Type': request.headers.get('Content-Type') || '' }, body: raw }).formData();
    } catch {
      return reply(origin, 400, 'format');
    }

    if (clean(form.get('_gotcha'), 200)) return reply(origin, 200); // bot: pretend success, send nothing

    const token = clean(form.get('cf-turnstile-response'), 2048);
    if (!token) return reply(origin, 400, 'challenge');
    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, remoteip: ip }),
    }).then((r) => r.json()).catch(() => ({ success: false }));
    if (!verify.success || !['valerols.github.io', 'localhost'].includes(verify.hostname)) return reply(origin, 403, 'challenge');

    const name = clean(form.get('name'), 80);
    const email = clean(form.get('email'), 120);
    const message = clean(form.get('message'), 3000);
    if (name.length < 2) return reply(origin, 400, 'name');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return reply(origin, 400, 'email');
    if (message.length < 20) return reply(origin, 400, 'message');
    if ((message.match(/https?:\/\/|www\./gi) || []).length > 2) return reply(origin, 400, 'links');
    if (/<\s*(script|iframe|a\s)/i.test(message)) return reply(origin, 400, 'html');

    await bump(env.RATE, `g:${day}`, 172800);
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Website contact form <onboarding@resend.dev>',
        to: [env.TO_EMAIL],
        reply_to: email,
        subject: `Website message from ${name.replace(/[\r\n]/g, ' ')}`,
        text: `From: ${name} <${email}>\n\n${message}\n\n-- sent through valerols.github.io`,
      }),
    });
    return sent.ok ? reply(origin, 200) : reply(origin, 502, 'delivery');
  },
};
