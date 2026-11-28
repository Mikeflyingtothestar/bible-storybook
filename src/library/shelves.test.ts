import { describe, expect, it } from 'vitest'

import { rememberChapter } from './shelves'

describe('library shelves', () => {
  it('keeps the latest chapter first and drops duplicates', () => {
    const first = rememberChapter([], { version: 'WEB', book: 'GEN', chapter: 1 })
    const second = rememberChapter(first, { version: 'WEB', book: 'PSA', chapter: 23 })
    const again = rememberChapter(second, { version: 'WEB', book: 'GEN', chapter: 1 })
    expect(again.map((item) => item.book)).toEqual(['GEN', 'PSA'])
    expect(rememberChapter(again, again[0]!)).toBe(again)
    const many = Array.from({ length: 10 }, (_, index) => ({ version: 'KJV', book: 'GEN', chapter: index + 1 }))
    expect(many.reduce((list, item) => rememberChapter(list, item), [] as typeof many)).toHaveLength(8)
  })
})
