export type GroupRole = 'owner' | 'admin' | 'leader' | 'member'

export function canModerate(role: GroupRole | null): boolean {
  return role === 'owner' || role === 'admin' || role === 'leader'
}

export function canAdmin(role: GroupRole | null): boolean {
  return role === 'owner' || role === 'admin'
}

export function memberRoom(count: number, limit: number): boolean {
  return count < limit
}

export function groupProgress(done: number, members: number): number {
  if (members <= 0) return 0
  return Math.round((Math.min(done, members) / members) * 100)
}

/** Presence is polled. A full church on the free Realtime cap should not hold a socket each. */
export const PRESENCE_POLL_MS = 8_000

export function presenceIsLive(lastSeenIso: string, nowMs: number, windowMs = 30_000): boolean {
  const seen = Date.parse(lastSeenIso)
  if (Number.isNaN(seen)) return false
  return nowMs - seen <= windowMs
}
