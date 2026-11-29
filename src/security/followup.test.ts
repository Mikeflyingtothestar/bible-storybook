import { createHmac } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { stripeSignatureValid } from '../../supabase/functions/billing-webhook/logic'
import { normaliseContact } from '../../supabase/functions/contact/logic'
import { decideMediaSign } from '../../supabase/functions/media-url/logic'
import { corsHeaders } from '../../supabase/functions/_shared/http'

const migration = readFileSync(join(process.cwd(), 'supabase/migrations/0011_security_followup.sql'), 'utf8')

describe('contact mail forwarding', () => {
  it('accepts a normal message and drops anything the table would reject', () => {
    expect(normaliseContact({ name: 'Ada', email: 'ada@example.com', topic: 'Press', message: 'Hello there, team.' })).toMatchObject({
      email: 'ada@example.com',
    })
    expect(normaliseContact({ name: 'Ada', email: 'ada@example.com', topic: 'Press', message: 'short' })).toBeNull()
    expect(normaliseContact({ name: 'Ada', email: 'not-an-email', topic: 'Press', message: 'Hello there, team.' })).toBeNull()
    expect(normaliseContact(null)).toBeNull()
  })

  it('strips header breaks out of the topic', () => {
    expect(normaliseContact({ name: 'Ada', email: 'ada@example.com', topic: 'Press\r\nBcc: evil@example.com', message: 'Hello there, team.' })?.topic).toBe(
      'Press  Bcc: evil@example.com',
    )
  })

  it('only reflects the two published site origins', () => {
    expect(corsHeaders('https://sfxbiblebook.netlify.app')['access-control-allow-origin']).toBe('https://sfxbiblebook.netlify.app')
    expect(corsHeaders('https://evil.example')['access-control-allow-origin']).toBe('https://mikeflyingtothestar.github.io')
    expect(corsHeaders(null)['access-control-allow-origin']).not.toBe('*')
  })
})

describe('private media signing', () => {
  const asset = {
    storage_bucket: 'media-private',
    storage_path: 'videos/story.mp4',
    feature_flag: 'video_mode',
    tier_required: 'premium' as const,
  }

  it('signs only a private path for a premium member while the flag is on', () => {
    expect(decideMediaSign({ userId: 'user-1', asset, flagEnabled: true, tier: 'premium' })).toBe('allowed')
    expect(decideMediaSign({ userId: null, asset, flagEnabled: true, tier: 'premium' })).toBe('unauthorized')
    expect(decideMediaSign({ userId: 'user-1', asset, flagEnabled: false, tier: 'premium' })).toBe('not-available')
    expect(decideMediaSign({ userId: 'user-1', asset, flagEnabled: true, tier: 'free' })).toBe('not-available')
    expect(decideMediaSign({ userId: 'user-1', asset: { ...asset, storage_bucket: 'media-public' }, flagEnabled: true, tier: 'premium' })).toBe('not-available')
    expect(decideMediaSign({ userId: 'user-1', asset: { ...asset, storage_path: '../secret' }, flagEnabled: true, tier: 'premium' })).toBe('bad-path')
  })
})

describe('billing webhook signature', () => {
  it('accepts a fresh Stripe signature and rejects a stale or forged one', async () => {
    const secret = 'whsec_test'
    const payload = '{"id":"evt_1"}'
    const now = 1_700_000_000
    const signature = createHmac('sha256', secret).update(`${now}.${payload}`).digest('hex')
    await expect(stripeSignatureValid(payload, `t=${now},v1=${signature}`, secret, now)).resolves.toBe(true)
    await expect(stripeSignatureValid(payload, `t=${now},v1=${signature}`, secret, now + 301)).resolves.toBe(false)
    await expect(stripeSignatureValid(payload, `t=${now},v1=${'ab'.repeat(32)}`, secret, now)).resolves.toBe(false)
    await expect(stripeSignatureValid(payload, null, secret, now)).resolves.toBe(false)
  })
})

describe('security migration', () => {
  it('stops anonymous callers executing a security-definer count', () => {
    expect(migration).toContain('function public.season_prayer_count(p_season text, p_day date)')
    expect(migration).toContain('security invoker')
    expect(migration).not.toContain('security definer set search_path = \'\' as $$\n  select count(*)')
  })

  it('rate limits contact by email and limits invite guessing', () => {
    expect(migration).toContain('lower(email) = lower(new.email)')
    expect(migration).toContain('private.consume_attempt')
    expect(migration).toContain("consume_attempt('join_family'")
    expect(migration).toContain("consume_attempt('request_friend'")
    expect(migration).toContain('emailed_at')
  })
})
