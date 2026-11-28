import { describe, expect, it } from 'vitest'

import { isPaused, pauseUntilDate, streakLine, streakMessage } from './streak'

describe('quiet and paused streaks', () => {
  it('hides the number and holds a pause for three days', () => {
    expect(streakLine(4, true, false)).toBe('Today is enough.')
    expect(streakLine(4, false, true)).toBe('Streak paused. Come back when you are ready.')
    expect(streakLine(0, false, false)).toBe(streakMessage(0))
    expect(pauseUntilDate('2026-11-28', 3)).toBe('2026-12-01')
    expect(isPaused('2026-11-29', '2026-12-01')).toBe(true)
    expect(isPaused('2026-12-02', '2026-12-01')).toBe(false)
    expect(isPaused('2026-11-29', '')).toBe(false)
  })
})