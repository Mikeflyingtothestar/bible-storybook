import { describe, expect, it } from 'vitest'

import { PLANS } from './plans'

const CHECKOUT = {
  'premium-monthly': 'https://buy.stripe.com/4gM00kafNbkC6ZgfewdZ60o',
  'premium-annual': 'https://buy.stripe.com/28EeVebjRfAS83kaYgdZ60p',
  family: 'https://buy.stripe.com/dRm7sM1JhcoG1EWeasdZ60q',
  'family-annual': 'https://buy.stripe.com/6oUcN61JhgEW4R85DWdZ60r',
} as const

describe('plan checkout links', () => {
  it('sends each paid plan to its live Stripe Payment Link', () => {
    for (const [id, url] of Object.entries(CHECKOUT)) {
      const plan = PLANS.find((item) => item.id === id)
      expect(plan?.checkoutUrl).toBe(url)
    }
    expect(PLANS.find((item) => item.id === 'church')?.checkoutUrl).toBeNull()
  })
})
