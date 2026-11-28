import { describe, expect, it } from 'vitest'

import { activeSeason, calendarDay, previewReading, readingFor, seasonWindow } from './calendar'

describe('church seasons', () => {
  it('uses the Kuala Lumpur date, so Advent is open on the evening before in UTC', () => {
    expect(calendarDay(new Date('2026-11-28T19:40:00Z'))).toBe('2026-11-29')
  })

  it('opens Advent on 29 Nov 2026 and keeps a reading for every day through Christmas Eve', () => {
    expect(readingFor('2026-11-28')).toBeNull()
    const first = readingFor('2026-11-29')
    const last = readingFor('2026-12-24')
    expect(first?.week).toBe('Hope')
    expect(first?.dayNumber).toBe(1)
    expect(last?.week).toBe('Love')
    expect(last?.dayNumber).toBe(26)
    expect(activeSeason('2026-12-01')).toBe('advent-2026')
  })

  it('marks Christmas and Lent, including Ash Wednesday and Easter', () => {
    expect(readingFor('2026-12-25')?.reference).toBe('John 1:14')
    expect(readingFor('2027-02-10')?.week).toBe('Return')
    expect(readingFor('2027-02-10')?.dayNumber).toBe(1)
    expect(readingFor('2027-03-28')?.week).toBe('Easter')
    expect(readingFor('2027-03-29')).toBeNull()
    expect(seasonWindow('lent-2027').start).toBe('2027-02-10')
  })

  it('shows today’s reading during the season and the first day outside it', () => {
    expect(previewReading('advent-2026', '2026-12-06').week).toBe('Peace')
    expect(previewReading('advent-2026', '2026-11-01').date).toBe('2026-11-29')
  })
})
