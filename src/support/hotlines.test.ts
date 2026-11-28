import { describe, expect, it } from 'vitest'

import { HOTLINES, hotlineLine } from './hotlines'

describe('crisis hotlines', () => {
  it('names Malaysia, Singapore, the United States, and the United Kingdom', () => {
    expect(HOTLINES.map((item) => item.id)).toEqual(['MY', 'SG', 'US', 'UK'])
    expect(hotlineLine(HOTLINES[0]!)).toContain('03-7627 2929')
    expect(hotlineLine(HOTLINES[1]!)).toContain('1767')
    expect(hotlineLine(HOTLINES[2]!)).toContain('988')
    expect(hotlineLine(HOTLINES[3]!)).toContain('116 123')
    for (const item of HOTLINES) expect(item.url.startsWith('https://')).toBe(true)
  })
})
