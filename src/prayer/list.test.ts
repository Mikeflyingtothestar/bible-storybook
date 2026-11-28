import { describe, expect, it } from 'vitest'

import { addPrayer, FREE_ACTIVE_PRAYERS, markAnswered, removePrayer } from './list'

describe('personal prayer list', () => {
  it('keeps seven active prayers and frees a slot when one is answered', () => {
    let items: { id: string; body: string; answered: boolean }[] = []
    for (let index = 0; index < FREE_ACTIVE_PRAYERS; index += 1) {
      const next = addPrayer(items, `Prayer ${index}`, String(index))
      expect(next.error).toBeNull()
      items = next.items
    }
    expect(addPrayer(items, 'One more', 'extra').error).toBe('full')
    items = markAnswered(items, '0')
    const added = addPrayer(items, 'After an answer', 'next')
    expect(added.error).toBeNull()
    expect(added.items.find((item) => item.id === 'next')?.answered).toBe(false)
  })

  it('ignores a blank line and can remove a prayer', () => {
    expect(addPrayer([], '   ', 'a').error).toBe('empty')
    const added = addPrayer([], 'For my neighbour', 'a')
    expect(removePrayer(added.items, 'a')).toEqual([])
  })
})