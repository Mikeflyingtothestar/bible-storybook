import { readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

type RedirectRule = {
  from: string
  to: string
  status: number
}

/** Netlify `_redirects` lines: from, to, status (optional ! and conditions). */
export function parseRedirects(source: string): RedirectRule[] {
  const rules: RedirectRule[] = []
  for (const line of source.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const [from, to, statusToken] = trimmed.split(/\s+/)
    if (!from || !to || !statusToken) continue
    const status = Number.parseInt(statusToken, 10)
    if (!Number.isFinite(status)) continue
    rules.push({ from, to, status })
  }
  return rules
}

function withoutTrailingSlashes(value: string): string {
  return value.replace(/\/+$/, '')
}

const redirectsPath = path.resolve(import.meta.dirname, '../public/_redirects')
const rules = parseRedirects(readFileSync(redirectsPath, 'utf8'))

describe('Netlify _redirects', () => {
  it('never 301s a path to itself aside from a trailing slash', () => {
    const loops = rules.filter(
      (rule) => rule.status === 301 && withoutTrailingSlashes(rule.from) === withoutTrailingSlashes(rule.to),
    )
    expect(loops).toEqual([])
  })

  it('serves the app shell for /bible-storybook and /bible-storybook/', () => {
    expect(rules).toContainEqual({ from: '/bible-storybook/', to: '/index.html', status: 200 })
    expect(rules).toContainEqual({ from: '/bible-storybook', to: '/index.html', status: 200 })
  })

  it('keeps the splat that strips the /bible-storybook prefix', () => {
    expect(rules).toContainEqual({ from: '/bible-storybook/*', to: '/:splat', status: 200 })
  })

  it('redirects / to /bible-storybook/index.html', () => {
    expect(rules).toContainEqual({ from: '/', to: '/bible-storybook/index.html', status: 301 })
  })
})
