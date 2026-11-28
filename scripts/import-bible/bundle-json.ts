/**
 * Write one JSON file per book for the official public-domain WEB and KJV.
 * Sources: https://ebible.org/find/details.php?id=eng-web and id=eng-kjv.
 * Does not put the text in the JavaScript bundle. Safe to re-run; skips the
 * download when .cache/bible already has the zip.
 */
import { execFile } from 'node:child_process'
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { promisify } from 'node:util'

import { BOOKS } from '../../src/bible/catalog'
import { parseUsfm, type BookRecord } from './parse'

const execFileAsync = promisify(execFile)
const root = path.resolve(import.meta.dirname, '../..')
const cacheDir = path.join(root, '.cache/bible')

const SOURCES = [
  {
    code: 'web',
    zip: 'eng-web_usfm.zip',
    url: 'https://ebible.org/Scriptures/eng-web_usfm.zip',
    page: 'https://ebible.org/find/details.php?id=eng-web',
  },
  {
    code: 'kjv',
    zip: 'eng-kjv_usfm.zip',
    url: 'https://ebible.org/Scriptures/eng-kjv_usfm.zip',
    page: 'https://ebible.org/find/details.php?id=eng-kjv',
  },
] as const

async function ensureZip(file: string, url: string): Promise<string> {
  const dest = path.join(cacheDir, file)
  try {
    await readFile(dest)
  } catch {
    const response = await fetch(url, { headers: { 'user-agent': 'bible-storybook-import/1.0' } })
    if (!response.ok) throw new Error(`Download failed ${response.status} ${url}`)
    await writeFile(dest, Buffer.from(await response.arrayBuffer()))
  }
  return dest
}

async function readBooks(zipName: string, url: string): Promise<BookRecord[]> {
  const zip = await ensureZip(zipName, url)
  const folder = path.join(cacheDir, zipName.replace(/\.zip$/, ''))
  await mkdir(folder, { recursive: true })
  await execFileAsync('unzip', ['-qo', zip, '-d', folder])
  const files = (await readdir(folder)).filter((name) => name.endsWith('.usfm'))
  const books: BookRecord[] = []
  for (const file of files) {
    const book = parseUsfm(await readFile(path.join(folder, file), 'utf8'))
    if (book) books.push(book)
  }
  if (books.length !== 66) throw new Error(`${zipName} parsed ${books.length} books, expected 66`)
  return books
}

function chapterVerses(book: BookRecord, chapterNumber: number): Record<string, string> {
  const chapter = book.chapters.find((item) => item.number === chapterNumber)
  if (!chapter || chapter.verses.length === 0) throw new Error(`${book.osis} is missing chapter ${chapterNumber}`)
  const verses = [...chapter.verses].sort((a, b) => a.number - b.number)
  const texts: Record<string, string> = {}
  for (const verse of verses) texts[String(verse.number)] = verse.text.replace(/^¶\s*/, '').replace(/\s+/g, ' ').trim()
  return texts
}

async function main(): Promise<void> {
  await mkdir(cacheDir, { recursive: true })
  const manifest: Record<string, { page: string; url: string; books: number; verses: number }> = {}
  for (const source of SOURCES) {
    const books = await readBooks(source.zip, source.url)
    const dir = path.join(root, 'public/bible', source.code)
    await mkdir(dir, { recursive: true })
    let verses = 0
    for (const info of BOOKS) {
      const book = books.find((item) => item.osis === info.osis)
      if (!book) throw new Error(`${source.code} is missing ${info.osis}`)
      const chapters: Record<string, Record<string, string>> = {}
      for (let number = 1; number <= info.chapters; number += 1) {
        const texts = chapterVerses(book, number)
        chapters[String(number)] = texts
        verses += Object.keys(texts).length
      }
      const extra = book.chapters.filter((chapter) => chapter.number > info.chapters)
      if (extra.length) throw new Error(`${source.code} ${info.osis} has unexpected chapter ${extra[0]?.number}`)
      await writeFile(path.join(dir, `${info.osis}.json`), JSON.stringify({ name: info.name, chapters }))
    }
    manifest[source.code] = { page: source.page, url: source.url, books: 66, verses }
    console.log(`${source.code}: 66 books, ${verses} verses`)
  }
  await writeFile(path.join(root, 'public/bible/manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
