export const PLANS = [
  {
    id: 'church',
    name: 'Fellowship',
    price: 'Contact us',
    detail: 'The highest plan. A church of up to about 150 people. Nothing is charged yet.',
    comingSoon: true,
    best: false,
    top: true,
    points: ['Prayer groups, wall, and sessions', 'Shared reading and admin counts', 'Premium for members of that church'],
    checkoutUrl: null,
  },
  {
    id: 'premium-monthly',
    name: 'Still Waters Monthly',
    price: 'US$5.99/month',
    detail: 'Slow down. Sleep well. Go deeper.',
    comingSoon: false,
    best: false,
    top: false,
    points: ['The fuller prayer and sleep library', 'More companion questions', 'Every illustrated story'],
    checkoutUrl: 'https://buy.stripe.com/4gM00kafNbkC6ZgfewdZ60o',
  },
  {
    id: 'premium-annual',
    name: 'Still Waters Annual',
    price: 'US$39.99/year',
    detail: 'The year’s best value. About US$3.33 a month.',
    comingSoon: false,
    best: true,
    top: false,
    points: ['Everything in Still Waters Monthly', 'One renewal a year', 'Best value beside paying month by month'],
    checkoutUrl: 'https://buy.stripe.com/28EeVebjRfAS83kaYgdZ60p',
  },
  {
    id: 'family',
    name: 'Family Table',
    price: 'US$9.99/month',
    detail: 'One home. Separate profiles. A story for every night.',
    comingSoon: false,
    best: false,
    top: false,
    points: ['Up to six profiles', 'Shared evening reminder', 'Each journal stays private'],
    checkoutUrl: 'https://buy.stripe.com/dRm7sM1JhcoG1EWeasdZ60q',
  },
  {
    id: 'family-annual',
    name: 'Family Table Annual',
    price: 'US$79.99/year',
    detail: 'The same household, billed once a year.',
    comingSoon: false,
    best: false,
    top: false,
    points: ['Everything in Family Table', 'Up to six profiles', 'One renewal a year'],
    checkoutUrl: 'https://buy.stripe.com/6oUcN61JhgEW4R85DWdZ60r',
  },
] as const

export const FREE_PLAN = {
  id: 'free',
  name: 'Daily Bread',
  price: 'US$0',
  detail: 'A little Scripture, every day. Free.',
} as const

export const CHURCH_PLAN = {
  id: 'church',
  name: 'Fellowship',
  price: 'Contact us',
  detail: 'Pray together, with the people you actually pray with.',
} as const

export type PlanId = (typeof PLANS)[number]['id']

export function isWaitlistPlan(id: string): id is PlanId {
  return id === 'premium-monthly' || id === 'premium-annual' || id === 'family' || id === 'family-annual' || id === 'church'
}

export function isWaitlistEmail(value: string): boolean {
  const email = value.trim()
  return email.length >= 6 && email.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}
