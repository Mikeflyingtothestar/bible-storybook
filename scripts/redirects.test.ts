import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const redirectsPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '../public/_redirects')

type Rule = { from: string; to: string; status: string }

function parseRedirects(source: string): Rule[] {
  return source
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const [from, to, status] = line.split(/\s+/)
      return { from, to, status }
    })
}

/** Netlify matches redirect paths with or without a trailing slash. */
function netlifyPath(value: string) {
  if (value.length > 1 && value.endsWith('/')) return value.slice(0, -1)
  return value
}

describe('Netlify redirects', () => {
  const rules = parseRedirects(readFileSync(redirectsPath, 'utf8'))

  it('does not force a trailing-slash redirect onto the same path', () => {
    const loops = rules.filter((rule) => rule.status.startsWith('301') && netlifyPath(rule.from) === netlifyPath(rule.to))
    expect(loops).toEqual([])
  })

  it('serves /bible-storybook from the root index without a redirect', () => {
    expect(rules).toContainEqual({ from: '/bible-storybook', to: '/index.html', status: '200' })
  })

  it('strips the base path for assets and routes, then falls back to the app', () => {
    const paths = rules.map((rule) => rule.from)
    expect(paths.indexOf('/bible-storybook')).toBeLessThan(paths.indexOf('/bible-storybook/*'))
    expect(paths.indexOf('/bible-storybook/*')).toBeLessThan(paths.indexOf('/*'))
    expect(rules).toContainEqual({ from: '/bible-storybook/*', to: '/:splat', status: '200' })
    expect(rules).toContainEqual({ from: '/*', to: '/index.html', status: '200' })
  })

  it('sends the bare domain to the base path', () => {
    expect(rules[0]).toEqual({ from: '/', to: '/bible-storybook/', status: '301!' })
  })
})
