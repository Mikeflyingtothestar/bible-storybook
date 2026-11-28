import { describe, expect, it } from 'vitest'

import { bookFromParam } from './catalog'
import { parseCitation } from './refs'

describe('Bible addresses', () => {
  it('accepts OSIS codes and spoken book names', () => {
    expect(bookFromParam('JHN')?.name).toBe('John')
    expect(bookFromParam('john')?.osis).toBe('JHN')
    expect(bookFromParam('1-john')?.osis).toBe('1JN')
    expect(bookFromParam('psalm')?.osis).toBe('PSA')
    expect(bookFromParam('song-of-solomon')?.osis).toBe('SNG')
  })

  it('reads a single verse and a short range', () => {
    expect(parseCitation('JHN.3.16')).toEqual({ osis: 'JHN', chapter: 3, start: 16, end: 16 })
    expect(parseCitation('John 3:16')).toEqual({ osis: 'JHN', chapter: 3, start: 16, end: 16 })
    expect(parseCitation('Numbers 6:24–26')).toEqual({ osis: 'NUM', chapter: 6, start: 24, end: 26 })
    expect(parseCitation('Psalm 23:1')).toEqual({ osis: 'PSA', chapter: 23, start: 1, end: 1 })
  })
})
