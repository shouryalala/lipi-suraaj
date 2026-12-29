export async function onRequestPost({ request, env }) {
  const fail = status => Response.json({ ok: false }, { status });
  if (!env.SHEETS_URL || !env.RSVP_SECRET) return fail(503);
  if (request.headers.get('Origin') !== new URL(request.url).origin) return fail(403);
  if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') return fail(415);
  const data = await request.json().catch(() => null);
  const name = typeof data?.name === 'string' ? data.name.trim() : '';
  const phone = typeof data?.phone === 'string' ? data.phone : '';
  const attendance = data?.attendance;
  if (!name || name.length > 100 || !/^\+?\d{8,15}$/.test(phone) || !['yes', 'no'].includes(attendance)) return fail(400);
  try {
    const result = await fetch(env.SHEETS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, attendance, secret: env.RSVP_SECRET }),
      signal: AbortSignal.timeout(15000)
    });
    if (result.ok && (await result.json()).ok === true) return Response.json({ ok: true });
  } catch {
    return fail(502);
  }
  return fail(502);
}
