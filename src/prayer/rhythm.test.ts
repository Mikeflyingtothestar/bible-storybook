import { describe, expect, it } from 'vitest'

import { prayerScript, rhythmMinutes } from './rhythm'

describe('daily rhythm', () => {
  it('maps old lengths onto 1, 3, 5, and 10 minutes', () => {
    expect(rhythmMinutes(2)).toBe(1)
    expect(rhythmMinutes(4)).toBe(3)
    expect(rhythmMinutes(5)).toBe(5)
    expect(rhythmMinutes(10)).toBe(10)
    expect(prayerScript(1, 'Morning', 'A short line.', 'Psalm 23:2').text).toBe('A short line.')
    expect(prayerScript(10, 'Morning', 'A short line.', 'Psalm 23:2').text).toContain('Rest here')
  })
})
