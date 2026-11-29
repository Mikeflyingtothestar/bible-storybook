// Signed URL for one private media object. Requires a signed-in user.
// Returns 403 when the video flag is off, the tier is too low, or the object is not in media-private.
import { createClient } from 'npm:@supabase/supabase-js@2'

import { corsHeaders } from '../_shared/http.ts'
import { asTier, decideMediaSign } from './logic.ts'

Deno.serve(async (request) => {
  const cors = corsHeaders(request.headers.get('origin'))
  if (request.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (request.method !== 'POST') return json({ error: 'method not allowed' }, 405, cors)

  const url = Deno.env.get('SUPABASE_URL')
  const anon = Deno.env.get('SUPABASE_ANON_KEY')
  const service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  const header = request.headers.get('Authorization')
  if (!url || !anon || !service || !header) return json({ error: 'unauthorized' }, 401, cors)

  const body = (await request.json().catch(() => null)) as { assetId?: string } | null
  if (!body?.assetId) return json({ error: 'asset required' }, 400, cors)

  const userClient = createClient(url, anon, { global: { headers: { Authorization: header } } })
  const { data: userData } = await userClient.auth.getUser()
  const userId = userData.user?.id ?? null
  const { data: asset, error } = await userClient
    .from('media_assets')
    .select('storage_bucket, storage_path, feature_flag, tier_required')
    .eq('id', body.assetId)
    .maybeSingle()

  let flagEnabled = !asset?.feature_flag
  if (userId && asset?.feature_flag) {
    const flag = await userClient.from('feature_flags').select('enabled').eq('key', asset.feature_flag).maybeSingle()
    flagEnabled = Boolean(flag.data?.enabled)
  }

  let tier = asTier(null)
  if (userId) {
    const ent = await userClient.from('entitlements').select('tier, expires_at').eq('user_id', userId).maybeSingle()
    const fresh = ent.data && (!ent.data.expires_at || new Date(ent.data.expires_at).getTime() > Date.now())
    tier = fresh ? asTier(ent.data?.tier) : 'free'
  }

  const decision = decideMediaSign({
    userId,
    asset: error || !asset ? null : { ...asset, tier_required: asTier(asset.tier_required) },
    flagEnabled,
    tier,
  })
  if (decision !== 'allowed' || !asset) {
    const status = decision === 'unauthorized' ? 401 : decision === 'bad-path' ? 400 : 403
    return json({ error: decision === 'unauthorized' ? 'unauthorized' : 'not available' }, status, cors)
  }

  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } })
  const signed = await admin.storage.from(asset.storage_bucket).createSignedUrl(asset.storage_path, 60 * 60)
  if (signed.error || !signed.data) return json({ error: 'could not sign' }, 500, cors)
  return json({ url: signed.data.signedUrl, expiresIn: 3600 }, 200, cors)
})

function json(body: unknown, status: number, cors: Record<string, string>): Response {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, 'content-type': 'application/json' } })
}
