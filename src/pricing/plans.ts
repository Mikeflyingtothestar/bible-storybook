export const PLANS = [
  { id: 'church', name: 'Church', price: 'Up to 150 people', detail: 'The highest plan. A church or ministry space, prayer groups, and sessions. Not included below.', comingSoon: true, best: false, top: true, points: ['Communities and roles', 'Prayer groups and sessions', 'Shared reading and admin'] },
  { id: 'premium-monthly', name: 'Monthly', price: 'US$5.99/month', detail: 'For one person who wants the fuller library and a longer night.', comingSoon: true, best: false, top: false, points: ['Every sleep story', 'More companion questions', 'The full reading library'] },
  { id: 'premium-annual', name: 'Annual', price: 'US$39.99/year', detail: 'A year of quiet mornings, for less than paying month by month.', comingSoon: true, best: true, top: false, points: ['Everything in Monthly', 'Two months included', 'One renewal a year'] },
  { id: 'family', name: 'Family', price: 'US$9.99/month', detail: 'One home, separate profiles, so each person keeps their own streak. Not a church space.', comingSoon: true, best: false, top: false, points: ['Up to six profiles', 'Shared evening reminder', 'Each journal stays private'] },
] as const

export type PlanId = (typeof PLANS)[number]['id']

export function isWaitlistPlan(id: string): id is Exclude<PlanId, 'free'> {
  return id === 'premium-monthly' || id === 'premium-annual' || id === 'family' || id === 'church'
}

export function isWaitlistEmail(value: string): boolean {
  const email = value.trim()
  return email.length >= 6 && email.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}
