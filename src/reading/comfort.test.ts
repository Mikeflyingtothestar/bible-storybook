import { describe, expect, it } from 'vitest'

import { scrollBehavior, verseLetterSpacing, verseLineHeight } from './comfort'

describe('reading comfort', () => {
  it('opens the line height, spaces letters, and keeps motion still when asked', () => {
    expect(verseLineHeight(20, 'open')).toBeGreaterThan(verseLineHeight(20, 'regular'))
    expect(verseLetterSpacing(true)).toBeGreaterThan(verseLetterSpacing(false))
    expect(scrollBehavior(true)).toBe('auto')
    expect(scrollBehavior(false)).toBe('smooth')
  })
})