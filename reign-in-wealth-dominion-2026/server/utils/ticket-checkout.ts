import type Stripe from 'stripe'
import { catalogue, checkoutOrigin, type StripeTicket } from './admission.ts'
import { eventCode, pricingVersion } from '../../shared/types/ticket-pricing.ts'
import { asObject, CheckoutProblem, quoteTicket } from './ticket-pricing.ts'

type StripeGateway = Pick<Stripe, 'prices' | 'checkout'>
export type StripePhase = 'price_lookup' | 'session_create'

export function redactStripeMessage(value: unknown): string {
  return (typeof value === 'string' ? value : 'Stripe request failed.')
    .replace(/\b(?:sk|rk|pk)_(?:test|live)_[^\s'"`<>]+/gi, '[redacted Stripe key]')
    .replace(/\bwhsec_[^\s'"`<>]+/gi, '[redacted webhook secret]')
    .replace(/\bBearer\s+\S+/gi, 'Bearer [redacted]')
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[redacted email]')
    .slice(0, 1000)
}

function diagnosticToken(value: unknown): string | undefined {
  return typeof value === 'string' && /^[A-Za-z0-9_.\[\]-]{1,180}$/.test(value) ? value : undefined
}

export function stripeDiagnostic(error: unknown, phase: StripePhase) {
  const details = asObject(error)
  return {
    phase,
    type: diagnosticToken(details.type),
    code: diagnosticToken(details.code),
    param: diagnosticToken(details.param),
    requestId: diagnosticToken(details.requestId),
    message: redactStripeMessage(details.message),
  }
}

export class StripeProviderProblem extends Error {
  readonly diagnostic: ReturnType<typeof stripeDiagnostic>

  constructor(error: unknown, phase: StripePhase) {
    super('Secure checkout could not be started. Please try again.')
    this.name = 'StripeProviderProblem'
    this.diagnostic = stripeDiagnostic(error, phase)
  }
}

function configurationError(code: string) {
  return new CheckoutProblem(503, code, 'Checkout is temporarily unavailable. Please contact the event organizer.')
}

export function validateTicketPrice(ticket: StripeTicket, price: Stripe.Price): string {
  const productId = typeof price.product === 'string' ? price.product : price.product?.id
  const inactiveProduct = typeof price.product === 'object' && price.product !== null && ('deleted' in price.product || !price.product.active)
  if (!price.active || price.type !== 'one_time' || price.billing_scheme !== 'per_unit' || price.currency !== 'usd' || price.unit_amount !== ticket.price * 100 || price.transform_quantity || !productId || inactiveProduct) {
    throw new CheckoutProblem(503, 'STRIPE_PRICE_MISMATCH', `The Stripe price for ${ticket.name} must be an active one-time USD price of $${ticket.price}. Contact the event organizer.`)
  }
  return productId
}

export async function createTicketCheckout(
  input: unknown,
  stripe: StripeGateway,
  configuredSiteUrl: string,
) {
  const quote = quoteTicket(input)
  const body = asObject(input)
  const attendee = asObject(body.attendee)
  const name = typeof attendee.name === 'string' ? attendee.name.trim() : ''
  const email = typeof attendee.email === 'string' ? attendee.email.trim().toLowerCase() : ''
  if (name.length < 2 || name.length > 200) {
    throw new CheckoutProblem(400, 'INVALID_ATTENDEE_NAME', 'Enter your full name (2 to 200 characters).')
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new CheckoutProblem(400, 'INVALID_ATTENDEE_EMAIL', 'Enter a valid email address.')
  }

  const origin = checkoutOrigin({ NUXT_PUBLIC_SITE_URL: configuredSiteUrl })
  if (!origin) throw configurationError('INVALID_SITE_URL')
  const ticket = catalogue().find((item) => item.id === quote.ticketId)!
  const attempt = body.attemptId
  if (attempt !== undefined && (typeof attempt !== 'string' || !/^[a-f0-9-]{36}$/i.test(attempt))) {
    throw new CheckoutProblem(400, 'INVALID_ATTEMPT', 'Please refresh the tickets page and try again.')
  }

  let line: Stripe.Checkout.SessionCreateParams.LineItem
  if (ticket.stripePriceId) {
    let price: Stripe.Price
    try { price = await stripe.prices.retrieve(ticket.stripePriceId, { expand: ['product'] }) }
    catch (error) { throw new StripeProviderProblem(error, 'price_lookup') }
    validateTicketPrice(ticket, price)
    line = { price: price.id, quantity: quote.quantity }
  } else {
    // Inline pricing keeps the event label and unit amount in sync in either Stripe mode.
    line = {
      quantity: quote.quantity,
      price_data: {
        currency: quote.currency,
        unit_amount: quote.unitAmount,
        product_data: {
          name: `The Overtaking 2027 — ${ticket.name}`,
          description: ticket.inclusions,
        },
      },
    }
  }

  const metadata = {
    ticketId: ticket.id,
    ticketName: ticket.name,
    quantity: String(quote.quantity),
    attendeeName: name,
    attendeeEmail: email,
    eventCode,
    pricingVersion,
    unitAmount: String(quote.unitAmount),
    inclusions: ticket.inclusions,
    venue: ticket.venue,
  }

  let session: Stripe.Checkout.Session
  try {
    session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [line],
      allow_promotion_codes: false,
      adaptive_pricing: { enabled: false },
      customer_email: email,
      client_reference_id: ticket.id,
      metadata,
      payment_intent_data: { metadata },
      success_url: `${origin}/tickets/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/tickets?cancelled=1&ticket=${ticket.id}`,
    }, attempt ? { idempotencyKey: `${eventCode}-${attempt}` } : {})
  } catch (error) {
    throw new StripeProviderProblem(error, 'session_create')
  }

  if (!session.url || session.currency !== quote.currency || session.amount_subtotal !== quote.subtotal || session.amount_total !== quote.total || (session.total_details?.amount_discount || 0) !== 0) {
    try { await stripe.checkout.sessions.expire(session.id) } catch { /* Do not return an incorrect payment URL. */ }
    throw configurationError('STRIPE_TOTAL_MISMATCH')
  }
  return { url: session.url, sessionId: session.id }
}
