// Forwards a saved contact message. No-ops when RESEND_API_KEY is unset.
// The key is a Supabase secret, never a file in this repo.
const cors = {
  'access-control-allow-origin': 'https://mikeflyingtothestar.github.io',
  'access-control-allow-headers': 'authorization, content-type, apikey',
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (request.method !== 'POST') return json({ ok: false }, 405)
  const key = Deno.env.get('RESEND_API_KEY')
  if (!key) return json({ ok: true, skipped: 'no-key' }, 200)
  const body = await request.json().catch(() => null) as { name?: string; email?: string; topic?: string; message?: string } | null
  if (!body?.email || !body.message) return json({ ok: true, skipped: 'empty' }, 200)
  const to = Deno.env.get('CONTACT_TO') ?? 'mike@starfetchx.com'
  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: 'Bible Storybook <onboarding@resend.dev>',
      to: [to],
      reply_to: body.email,
      subject: `[Contact] ${body.topic ?? 'Message'}`,
      html: `<p>${escapeHtml(body.name ?? '')} (${escapeHtml(body.email)})</p><p>${escapeHtml(body.message)}</p>`,
    }),
  })
  return json({ ok: true, emailed: sent.ok }, 200)
})

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char)
}

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, 'content-type': 'application/json' } })
}
