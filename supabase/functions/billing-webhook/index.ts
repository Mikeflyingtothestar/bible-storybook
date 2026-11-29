// Billing stays off. A configured webhook must carry a valid Stripe signature.
// Nothing here grants a plan, credits, or a tier.
import { stripeSignatureValid } from './logic.ts'

Deno.serve(async (request) => {
  if (request.method !== 'POST') return new Response('method not allowed', { status: 405 })
  const secret = Deno.env.get('BILLING_WEBHOOK_SECRET')
  if (!secret) return Response.json({ ok: false, billing: false, stored: false }, { status: 503 })
  const payload = await request.text()
  const valid = await stripeSignatureValid(payload, request.headers.get('stripe-signature'), secret)
  if (!valid) return Response.json({ error: 'invalid signature' }, { status: 400 })
  return Response.json({ ok: true, billing: false, verified: true, stored: false })
})
