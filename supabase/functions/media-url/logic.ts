export type Tier = 'free' | 'plus' | 'premium'

const RANK: Record<Tier, number> = { free: 0, plus: 1, premium: 2 }
const TIERS = new Set<Tier>(['free', 'plus', 'premium'])

export type MediaAsset = {
  storage_bucket: string
  storage_path: string
  feature_flag: string | null
  tier_required: Tier
}

export type MediaSignDecision = 'allowed' | 'unauthorized' | 'not-available' | 'bad-path'

export function asTier(value: string | null | undefined): Tier {
  return value && TIERS.has(value as Tier) ? (value as Tier) : 'free'
}

export function safeStoragePath(path: string): boolean {
  return path.length > 0 && !path.startsWith('/') && !path.includes('\\') && !path.split('/').includes('..')
}

/**
 * Signed URLs are only for a private object the caller is allowed to play.
 * The database policy is the first check. This one still refuses a flag that is off,
 * a tier that is too low, and any bucket other than media-private.
 */
export function decideMediaSign(input: {
  userId: string | null
  asset: MediaAsset | null
  flagEnabled: boolean
  tier: Tier
}): MediaSignDecision {
  if (!input.userId) return 'unauthorized'
  const asset = input.asset
  if (!asset || asset.storage_bucket !== 'media-private') return 'not-available'
  if (!safeStoragePath(asset.storage_path)) return 'bad-path'
  if (asset.feature_flag && !input.flagEnabled) return 'not-available'
  if (RANK[input.tier] < RANK[asset.tier_required]) return 'not-available'
  return 'allowed'
}
