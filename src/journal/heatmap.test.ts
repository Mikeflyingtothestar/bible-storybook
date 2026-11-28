import { describe, expect, it } from 'vitest'

import { monthCells } from './heatmap'

describe('faith calendar', () => {
  it('marks opened days in the month that contains today', () => {
    const month = monthCells(['2026-11-01', '2026-11-28', '2026-10-31'], '2026-11-28')
    expect(month.label).toBe('November 2026')
    expect(month.cells).toHaveLength(30)
    expect(month.cells[0]).toMatchObject({ day: 1, opened: true })
    expect(month.cells[27]).toMatchObject({ day: 28, opened: true })
    expect(month.cells[1]?.opened).toBe(false)
  })
})
