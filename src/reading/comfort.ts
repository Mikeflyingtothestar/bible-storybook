export type LineSpacing = 'regular' | 'open'

export function verseLineHeight(fontSize: number, spacing: LineSpacing): number {
  return Math.round(fontSize * (spacing === 'open' ? 2.15 : 1.75))
}

export function verseLetterSpacing(dyslexia: boolean): number {
  return dyslexia ? 0.6 : 0
}

export function scrollBehavior(reduceMotion: boolean): 'auto' | 'smooth' {
  return reduceMotion ? 'auto' : 'smooth'
}
