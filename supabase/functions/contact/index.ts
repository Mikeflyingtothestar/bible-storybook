// Forwards a contact row that was just saved. A direct call cannot send mail on its own.
// RESEND_API_KEY and SUPABASE_SERVICE_ROLE_KEY are hosted secrets, never files in this repo.
import { createClient } from 'npm:@supabase/supabase-js@2'

import { corsHeaders, escapeHtml } from '../_shared/http.ts'
import { normaliseContact } from './logic.ts'

Deno.serve(async (request) => {
  const cors = corsHeaders(request.headers.get('origin'))
  if (request.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (request.method !== 'POST') return json({ ok: false }, 405, cors)

  const key = Deno.env.get('RESEND_API_KEY')
  if (!key) return json({ ok: true, skipped: 'no-key' }, 200, cors)

  const url = Deno.env.get('SUPABASE_URL')
  const service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!url || !service) return json({ ok: false, skipped: 'unavailable' }, 200, cors)

  const parsed = normaliseContact(await request.json().catch(() => null))
  if (!parsed) return json({ ok: true, skipped: 'empty' }, 200, cors)

  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } })
  const since = new Date(Date.now() - 15 * 60 * 1000).toISOString()
  const found = await admin
    .from('contact_messages')
    .select('id')
    .eq('email', parsed.email)
    .eq('message', parsed.message)
    .is('emailed_at', null)
    .gte('created_at', since)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (found.error || !found.data) return json({ ok: true, skipped: 'not-saved' }, 200, cors)

  const claimed = await admin
    .from('contact_messages')
    .update({ emailed_at: new Date().toISOString() })
    .eq('id', found.data.id)
    .is('emailed_at', null)
    .select('id')
  if (claimed.error || !claimed.data?.length) return json({ ok: true, skipped: 'not-saved' }, 200, cors)

  const to = Deno.env.get('CONTACT_TO') ?? 'mike@starfetchx.com'
  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: 'Bible Storybook <onboarding@resend.dev>',
      to: [to],
      reply_to: parsed.email,
      subject: `[Contact] ${parsed.topic}`,
      html: `<p>${escapeHtml(parsed.name)} (${escapeHtml(parsed.email)})</p><p>${escapeHtml(parsed.church)}</p><p>${escapeHtml(parsed.message)}</p>`,
    }),
  })
  if (!sent.ok) {
    await admin.from('contact_messages').update({ emailed_at: null }).eq('id', found.data.id)
    return json({ ok: true, emailed: false }, 200, cors)
  }
  return json({ ok: true, emailed: true }, 200, cors)
})

function json(body: unknown, status: number, cors: Record<string, string>): Response {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, 'content-type': 'application/json' } })
}
