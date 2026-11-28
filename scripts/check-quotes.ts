import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

import { BOOKS } from '../src/bible/catalog'
import { normalizeScripture, parseCitation } from '../src/bible/refs'

export type QuoteHit = { file: string; ref: string; text: string }

const root = path.resolve(import.meta.dirname, '..')

export function loadVersion(code: 'web' | 'kjv'): Map<string, string> {
  const map = new Map<string, string>()
  for (const book of BOOKS) {
    const file = JSON.parse(readFileSync(path.join(root, 'public/bible', code, `${book.osis}.json`), 'utf8')) as {
      chapters: Record<string, Record<string, string>>
    }
    for (const [chapter, verses] of Object.entries(file.chapters)) {
      for (const [number, text] of Object.entries(verses)) map.set(`${book.osis}.${chapter}.${number}`, text)
    }
    for (let chapter = 1; chapter <= book.chapters; chapter += 1) {
      if (!file.chapters[String(chapter)]) throw new Error(`${code} ${book.osis} is missing chapter ${chapter}`)
    }
  }
  if (map.size < 30000) throw new Error(`${code} has ${map.size} verses, expected the full Protestant canon`)
  return map
}

export function officialText(ref: string, version: Map<string, string>): string | null {
  const span = parseCitation(ref)
  if (!span) return null
  const parts: string[] = []
  for (let verse = span.start; verse <= span.end; verse += 1) {
    const text = version.get(`${span.osis}.${span.chapter}.${verse}`)
    if (!text) return null
    parts.push(text)
  }
  return parts.join(' ')
}

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === 'public' || entry === 'dist' || entry.startsWith('.')) continue
    const full = path.join(dir, entry)
    if (statSync(full).isDirectory()) walk(full, out)
    else if (/\.(tsx?|md)$/.test(entry)) out.push(full)
  }
  return out
}

function unescape(value: string): string {
  return value.replace(/\\'/g, "'").replace(/\\n/g, ' ')
}

/** Scripture stored next to a reference. Story narrations are retellings and are checked separately. */
export function inlineQuotes(files = walk(path.join(root, 'src')).concat(walk(path.join(root, 'app')))): QuoteHit[] {
  const hits: QuoteHit[] = []
  for (const file of files) {
    const source = readFileSync(file, 'utf8')
    const relative = path.relative(root, file)
    const refRe = /(?:osisRef|reference):\s*'([^']+)'/g
    let match: RegExpExecArray | null
    while ((match = refRe.exec(source))) {
      const after = source.slice(match.index, match.index + 700)
      const single = /text:\s*'((?:\\'|[^'])*)'/.exec(after)
      const double = /text:\s*"((?:\\"|[^"])*)"/.exec(after)
      const chosen = !single ? double : !double ? single : single.index <= double.index ? single : double
      if (!chosen) continue
      hits.push({ file: relative, ref: match[1] ?? '', text: unescape(chosen[1] ?? '') })
    }
  }
  return hits
}

export function sampleQuotes(): QuoteHit[] {
  const file = JSON.parse(readFileSync(path.join(root, 'src/content/sample-web.json'), 'utf8')) as {
    chapters: { book: string; chapter: number; verses: { number: number; text: string }[] }[]
  }
  return file.chapters.flatMap((chapter) =>
    chapter.verses.map((verse) => ({
      file: 'src/content/sample-web.json',
      ref: `${chapter.book}.${chapter.chapter}.${verse.number}`,
      text: verse.text,
    })),
  )
}

export function storyReferences(): { file: string; ref: string }[] {
  const source = readFileSync(path.join(root, 'src/stories/catalog.ts'), 'utf8')
  return [...source.matchAll(/'(GEN|EXO|LEV|NUM|DEU|JOS|JDG|RUT|1SA|2SA|1KI|2KI|1CH|2CH|EZR|NEH|EST|JOB|PSA|PRO|ECC|SNG|ISA|JER|LAM|EZK|DAN|HOS|JOL|AMO|OBA|JON|MIC|NAM|HAB|ZEP|HAG|ZEC|MAL|MAT|MRK|LUK|JHN|ACT|ROM|1CO|2CO|GAL|EPH|PHP|COL|1TH|2TH|1TI|2TI|TIT|PHM|HEB|JAS|1PE|2PE|1JN|2JN|3JN|JUD|REV)\.(\d+)\.(\d+)'/g)].map((match) => ({
    file: 'src/stories/catalog.ts',
    ref: match[0].slice(1, -1),
  }))
}

export function blogKjvQuotes(): QuoteHit[] {
  const source = readFileSync(path.join(root, 'src/blog/catalog.ts'), 'utf8')
  const hits: QuoteHit[] = []
  const pattern = /"([^"]+)"\s*\(([^)]+),\s*KJV\)/g
  let match: RegExpExecArray | null
  while ((match = pattern.exec(source))) {
    hits.push({ file: 'src/blog/catalog.ts', ref: (match[2] ?? '').trim(), text: (match[1] ?? '').replace(/\\'/g, "'") })
  }
  return hits
}

function scriptureMatches(quote: string, official: string): boolean {
  const left = normalizeScripture(quote).replace(/[.,;:!?]+$/, '').toLowerCase()
  const right = normalizeScripture(official).replace(/[.,;:!?]+$/, '').toLowerCase()
  return left.length >= 12 && (right === left || right.includes(left))
}

export function mismatches(hits: QuoteHit[], version: Map<string, string>): { hit: QuoteHit; expected: string | null }[] {
  const problems: { hit: QuoteHit; expected: string | null }[] = []
  for (const hit of hits) {
    const expected = officialText(hit.ref, version)
    if (!expected || !scriptureMatches(hit.text, expected)) problems.push({ hit, expected })
  }
  return problems
}
