import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

type Rule = {
  from: string
  to: string
  status: number
}

const redirectsPath = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '../public/_redirects',
)

/** Netlify matches a path and its trailing-slash twin as one path. */
function normalize(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith('/'))
    return pathname.slice(0, -1)
  return pathname
}

function parseRedirects(source: string): Rule[] {
  return source
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const [from, to, code = '301'] = line.split(/\s+/)
      return {
        from,
        to,
        status: Number(code.replace('!', '')),
      }
    })
}

function matchRule(rule: Rule, requestPath: string) {
  const request = normalize(requestPath)
  if (rule.from.endsWith('/*')) {
    const prefix = normalize(rule.from.slice(0, -2))
    if (request === prefix || !request.startsWith(`${prefix}/`)) return null
    const splat = request.slice(prefix.length + 1)
    return rule.to.replace(':splat', splat)
  }
  if (normalize(rule.from) === request) return rule.to
  return null
}

type Hop = { path: string; status: number; location?: string; rewrite?: string }

/** Follow Netlify's first-match rules. A 3xx whose target normalizes to the same path is a loop. */
function follow(rules: Rule[], start: string): Hop[] {
  const hops: Hop[] = []
  let current = start
  const seen = new Set<string>()
  for (let i = 0; i < 6; i += 1) {
    const key = normalize(current)
    if (seen.has(key)) {
      throw new Error(`redirect loop at ${current}`)
    }
    seen.add(key)
    const rule = rules.find(
      (candidate) => matchRule(candidate, current) !== null,
    )
    const target = rule ? matchRule(rule, current) : null
    if (!rule || !target) {
      hops.push({ path: current, status: 200 })
      return hops
    }
    if (rule.status >= 300 && rule.status < 400) {
      if (normalize(target) === key)
        throw new Error(`redirect loop at ${current} -> ${target}`)
      hops.push({ path: current, status: rule.status, location: target })
      current = target
      continue
    }
    hops.push({ path: current, status: rule.status, rewrite: target })
    return hops
  }
  throw new Error(`redirect loop at ${current}`)
}

describe('Netlify _redirects', () => {
  const rules = parseRedirects(readFileSync(redirectsPath, 'utf8'))

  it('does not redirect a path to itself', () => {
    for (const rule of rules) {
      if (rule.status < 300 || rule.status >= 400) continue
      expect(normalize(rule.to), `${rule.from} -> ${rule.to}`).not.toBe(
        normalize(rule.from),
      )
    }
  })

  it('serves /bible-storybook/ from index.html without a redirect', () => {
    for (const request of ['/bible-storybook/', '/bible-storybook']) {
      const hops = follow(rules, request)
      expect(hops).toEqual([
        { path: request, status: 200, rewrite: '/index.html' },
      ])
    }
  })

  it('sends the site root to the app, which then serves', () => {
    const hops = follow(rules, '/')
    expect(hops[0]?.status).toBe(301)
    expect(normalize(hops[0]?.location ?? '')).toBe('/bible-storybook')
    expect(hops.at(-1)).toMatchObject({ status: 200, rewrite: '/index.html' })
  })

  it('strips the prefix for nested assets and routes', () => {
    expect(follow(rules, '/bible-storybook/favicon.ico')).toEqual([
      {
        path: '/bible-storybook/favicon.ico',
        status: 200,
        rewrite: '/favicon.ico',
      },
    ])
    expect(follow(rules, '/bible-storybook/_expo/static/js/entry.js')).toEqual([
      {
        path: '/bible-storybook/_expo/static/js/entry.js',
        status: 200,
        rewrite: '/_expo/static/js/entry.js',
      },
    ])
    expect(follow(rules, '/bible-storybook/pricing/')).toEqual([
      { path: '/bible-storybook/pricing/', status: 200, rewrite: '/pricing' },
    ])
  })

  it('rejects the forced trailing-slash rule that looped in production', () => {
    const broken = parseRedirects(
      '/bible-storybook /bible-storybook/ 301!\n/ /bible-storybook/ 301!\n',
    )
    expect(() => follow(broken, '/bible-storybook/')).toThrow(/redirect loop/)
  })
})
