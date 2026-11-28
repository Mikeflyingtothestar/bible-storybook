export type ChurchMode = 'open' | 'preview' | 'locked'

/** Creating a church space requires an entitlement whose source is church. Joining does not. */
export function churchMode(entitled: boolean, preview: boolean): ChurchMode {
  if (entitled) return 'open'
  if (preview) return 'preview'
  return 'locked'
}

export function canWriteChurch(mode: ChurchMode): boolean {
  return mode === 'open'
}

export function canEnterChurch(mode: ChurchMode, memberships: number): boolean {
  return mode === 'open' || mode === 'preview' || memberships > 0
}
