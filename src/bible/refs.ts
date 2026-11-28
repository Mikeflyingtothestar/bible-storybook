import { BOOKS } from './catalog'

const NAMES: [string, string][] = [
  ...BOOKS.map((book) => [book.name.toLowerCase(), book.osis] as [string, string]),
  ['psalm', 'PSA'],
  ['song of songs', 'SNG'],
  ['canticles', 'SNG'],
]

NAMES.sort((a, b) => b[0].length - a[0].length)

export type VerseSpan = { osis: string; chapter: number; start: number; end: number }

/** `JHN.3.16`, `John 3:16`, or `Numbers 6:24-26`. */
export function parseCitation(input: string): VerseSpan | null {
  const osis = input.trim().match(/^([A-Z0-9]+)\.(\d+)\.(\d+)$/)
  if (osis) {
    const verse = Number(osis[3])
    return { osis: osis[1] ?? '', chapter: Number(osis[2]), start: verse, end: verse }
  }
  const normalized = input.trim().toLowerCase().replace(/[–—]/g, '-')
  for (const [name, code] of NAMES) {
    if (!normalized.startsWith(name)) continue
    const rest = normalized.slice(name.length).trim()
    const match = rest.match(/^(\d+):(\d+)(?:-(\d+))?$/)
    if (!match) return null
    const start = Number(match[2])
    const end = match[3] ? Number(match[3]) : start
    if (end < start) return null
    return { osis: code, chapter: Number(match[1]), start, end }
  }
  return null
}

export function normalizeScripture(text: string): string {
  return text
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/^¶\s*/, '')
    .replace(/\s+/g, ' ')
    .trim()
}
