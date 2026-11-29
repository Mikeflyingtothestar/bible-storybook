// Deploy with the Supabase CLI. RESEND_API_KEY is a hosted secret, never a file in this repo.
// SUPABASE_URL, SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY are injected by Supabase.
import { createClient } from 'npm:@supabase/supabase-js@2'

import { corsHeaders } from '../_shared/http.ts'
import { decideWelcome, welcomeHtml } from './logic.ts'

const FROM = () => Deno.env.get('WELCOME_FROM') ?? 'Bible Storybook <onboarding@resend.dev>'

Deno.serve(async (request) => {
  const cors = corsHeaders(request.headers.get('origin'))
  if (request.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (request.method !== 'POST') return json({ ok: false, skipped: 'method' }, 405, cors)

  const url = Deno.env.get('SUPABASE_URL')
  const anon = Deno.env.get('SUPABASE_ANON_KEY')
  const service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  const header = request.headers.get('Authorization')
  if (!url || !anon || !service || !header) return json({ ok: false, skipped: 'unauthorized' }, 401, cors)

  const userClient = createClient(url, anon, { global: { headers: { Authorization: header } } })
  const { data, error } = await userClient.auth.getUser()
  if (error || !data.user) return json({ ok: false, skipped: 'unauthorized' }, 401, cors)

  const key = Deno.env.get('RESEND_API_KEY')
  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } })
  const existing = await admin.from('welcome_sent').select('user_id').eq('user_id', data.user.id).maybeSingle()
  const decision = decideWelcome({
    emailConfirmed: Boolean(data.user.email_confirmed_at),
    email: data.user.email ?? null,
    alreadySent: Boolean(existing.data),
    hasKey: Boolean(key),
  })
  if (decision !== 'send' || !data.user.email || !key) return json({ ok: true, skipped: decision }, 200, cors)

  const inserted = await admin.from('welcome_sent').insert({ user_id: data.user.id })
  if (inserted.error) {
    if (inserted.error.code === '23505') return json({ ok: true, skipped: 'already-sent' }, 200, cors)
    return json({ ok: false, skipped: 'unavailable' }, 200, cors)
  }

  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: FROM(),
      to: [data.user.email],
      subject: 'Welcome to Bible Storybook',
      html: welcomeHtml(),
    }),
  })
  if (!sent.ok) {
    await admin.from('welcome_sent').delete().eq('user_id', data.user.id)
    return json({ ok: false, skipped: 'send-failed' }, 200, cors)
  }
  return json({ ok: true, sent: true }, 200, cors)
})

function json(body: unknown, status: number, cors: Record<string, string>): Response {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, 'content-type': 'application/json' } })
}
