import { BOOKS, bookByOsis, type VersionCode } from './catalog'
import { BASE_PATH, PRODUCTION_SITE_URL } from '../lib/site-url'

export type BundledBook = {
  name: string
  chapters: Record<string, Record<string, string>>
}

const cache = new Map<string, Promise<BundledBook>>()

export function bundledVersions(version: VersionCode): version is 'WEB' | 'KJV' {
  return version === 'WEB' || version === 'KJV'
}

export function bibleBookUrl(version: 'WEB' | 'KJV', osis: string): string {
  const path = `/bible/${version.toLowerCase()}/${osis}.json`
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}${BASE_PATH}${path}`
  }
  return `${PRODUCTION_SITE_URL}${path}`
}

export function loadBundledBook(version: 'WEB' | 'KJV', osis: string): Promise<BundledBook> {
  const key = `${version}:${osis}`
  const existing = cache.get(key)
  if (existing) return existing
  const pending = fetch(bibleBookUrl(version, osis)).then(async (response) => {
    if (!response.ok) throw new Error(`Missing ${version} ${osis}`)
    return (await response.json()) as BundledBook
  })
  cache.set(key, pending)
  return pending
}

export async function bundledChapter(version: 'WEB' | 'KJV', osis: string, chapter: number): Promise<{ bookName: string; verses: { number: number; text: string }[] } | null> {
  const book = await loadBundledBook(version, osis)
  const verses = book.chapters[String(chapter)]
  if (!verses) return null
  return {
    bookName: book.name || bookByOsis(osis)?.name || osis,
    verses: Object.entries(verses)
      .map(([number, text]) => ({ number: Number(number), text }))
      .sort((a, b) => a.number - b.number),
  }
}

export async function searchBundled(version: 'WEB' | 'KJV', query: string, limit = 30): Promise<{ osisRef: string; text: string; book: string; chapter: number; number: number }[]> {
  const needle = query.trim().toLowerCase()
  if (needle.length < 2) return []
  const hits: { osisRef: string; text: string; book: string; chapter: number; number: number }[] = []
  await Promise.all(
    BOOKS.map(async (info) => {
      let book: BundledBook
      try {
        book = await loadBundledBook(version, info.osis)
      } catch {
        return
      }
      for (const [chapter, verses] of Object.entries(book.chapters)) {
        for (const [number, text] of Object.entries(verses)) {
          if (hits.length >= limit) return
          if (!text.toLowerCase().includes(needle)) continue
          hits.push({
            osisRef: `${info.osis}.${chapter}.${number}`,
            text,
            book: info.osis,
            chapter: Number(chapter),
            number: Number(number),
          })
        }
      }
    }),
  )
  return hits.slice(0, limit)
}
