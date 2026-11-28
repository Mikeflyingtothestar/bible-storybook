export const RHYTHM_MINUTES = [1, 3, 5, 10] as const
export type RhythmMinutes = (typeof RHYTHM_MINUTES)[number]

/** Older 2-minute saves land on the nearest current length. */
export function rhythmMinutes(value: number): RhythmMinutes {
  if (value === 1 || value === 3 || value === 5 || value === 10) return value
  if (value <= 2) return 1
  if (value <= 4) return 3
  if (value <= 7) return 5
  return 10
}

export function prayerScript(minutes: RhythmMinutes, title: string, body: string, verse: string): { text: string; rate: number } {
  if (minutes === 1) return { text: body, rate: 1 }
  if (minutes === 3) return { text: `${body} ${verse}`, rate: 1 }
  if (minutes === 5) return { text: `${title}. ${body} ${verse}`, rate: 0.95 }
  return { text: `${title}. ${body} ${verse} Rest here for a moment.`, rate: 0.9 }
}
