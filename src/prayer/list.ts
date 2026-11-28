export const FREE_ACTIVE_PRAYERS = 7

export type PrayerItem = {
  id: string
  body: string
  answered: boolean
}

export function activePrayers(items: PrayerItem[]): PrayerItem[] {
  return items.filter((item) => !item.answered)
}

export function addPrayer(items: PrayerItem[], body: string, id: string): { items: PrayerItem[]; error: 'empty' | 'full' | null } {
  const text = body.trim().slice(0, 280)
  if (!text) return { items, error: 'empty' }
  if (activePrayers(items).length >= FREE_ACTIVE_PRAYERS) return { items, error: 'full' }
  return { items: [{ id, body: text, answered: false }, ...items].slice(0, 40), error: null }
}

export function markAnswered(items: PrayerItem[], id: string): PrayerItem[] {
  return items.map((item) => (item.id === id ? { ...item, answered: true } : item))
}

export function removePrayer(items: PrayerItem[], id: string): PrayerItem[] {
  return items.filter((item) => item.id !== id)
}
