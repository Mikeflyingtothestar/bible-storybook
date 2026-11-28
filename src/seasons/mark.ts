import { supabase } from '@/src/lib/supabase'

export function seasonMarkKey(season: string, day: string): string {
  return `bible-storybook-season:${season}:${day}`
}

export function readLocalMark(season: string, day: string): boolean {
  if (typeof localStorage === 'undefined') return false
  return localStorage.getItem(seasonMarkKey(season, day)) === '1'
}

export function writeLocalMark(season: string, day: string): void {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(seasonMarkKey(season, day), '1')
}

/** Records the signed-in user, then returns an anonymous count. A missing table or a duplicate insert does not throw. */
export async function recordSeasonPrayer(season: string, day: string): Promise<number | null> {
  writeLocalMark(season, day)
  const { data } = await supabase.auth.getUser()
  if (data.user) {
    await supabase.from('season_marks').insert({ user_id: data.user.id, season_id: season, day })
  }
  const count = await supabase.rpc('season_prayer_count', { p_season: season, p_day: day })
  return typeof count.data === 'number' ? count.data : null
}

export async function loadSeasonCount(season: string, day: string): Promise<number | null> {
  const count = await supabase.rpc('season_prayer_count', { p_season: season, p_day: day })
  return typeof count.data === 'number' ? count.data : null
}
