import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { decideWelcome, welcomeHtml } from '../../supabase/functions/welcome-email/logic'
import { shouldRequestWelcome } from './request'

const templates = readdirSync(join(process.cwd(), 'supabase/templates')).filter((name) => name.endsWith('.html'))

describe('welcome email', () => {
  it('sends once, only after confirmation, and only when a key exists', () => {
    const ready = { emailConfirmed: true, email: 'a@b.co', alreadySent: false, hasKey: true }
    expect(decideWelcome(ready)).toBe('send')
    expect(decideWelcome({ ...ready, email: null })).toBe('no-email')
    expect(decideWelcome({ ...ready, emailConfirmed: false })).toBe('unconfirmed')
    expect(decideWelcome({ ...ready, alreadySent: true })).toBe('already-sent')
    expect(decideWelcome({ ...ready, hasKey: false })).toBe('no-key')
  })

  it('includes the three first steps, the app, and a preferences note', () => {
    const html = welcomeHtml('https://example.test/bible-storybook')
    expect(html).toContain('Daily verse')
    expect(html).toContain('Prayer')
    expect(html).toContain('Sleep')
    expect(html).toContain('https://example.test/bible-storybook')
    expect(html.toLowerCase()).toContain('once')
    expect(html).toContain('#F7F4EE')
    expect(html.toLowerCase()).not.toContain('<script')
  })

  it('asks for a welcome only after a normal session', () => {
    expect(shouldRequestWelcome({ recovery: false, hasSession: true })).toBe(true)
    expect(shouldRequestWelcome({ recovery: true, hasSession: true })).toBe(false)
    expect(shouldRequestWelcome({ recovery: false, hasSession: false })).toBe(false)
  })
})

describe('auth email templates', () => {
  it('ships the four light, email-safe templates', () => {
    expect(templates.sort()).toEqual(['confirmation.html', 'email_change.html', 'magic_link.html', 'recovery.html'])
    for (const name of templates) {
      const html = readFileSync(join(process.cwd(), 'supabase/templates', name), 'utf8')
      expect(html).toContain('{{ .ConfirmationURL }}')
      expect(html).toContain('#F7F4EE')
      expect(html).toContain('role="presentation"')
      expect(html.toLowerCase()).not.toContain('<script')
      expect(html).not.toContain('stylesheet')
    }
    const change = readFileSync(join(process.cwd(), 'supabase/templates/email_change.html'), 'utf8')
    expect(change).toContain('{{ .NewEmail }}')
  })
})
