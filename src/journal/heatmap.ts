export type MonthCell = { key: string; day: number; opened: boolean }

export function monthCells(localDates: readonly string[], today: string): { label: string; cells: MonthCell[] } {
  const [year, month] = today.split('-').map(Number)
  const y = year ?? 1970
  const m = month ?? 1
  const marked = new Set(localDates)
  const count = new Date(Date.UTC(y, m, 0)).getUTCDate()
  const cells = Array.from({ length: count }, (_, index) => {
    const day = index + 1
    const key = `${y}-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return { key, day, opened: marked.has(key) }
  })
  const label = new Date(Date.UTC(y, m - 1, 1)).toLocaleString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' })
  return { label, cells }
}
