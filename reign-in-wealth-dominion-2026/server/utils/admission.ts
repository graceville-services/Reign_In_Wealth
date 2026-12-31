import { admissions, type Ticket } from '../../shared/types/ticket-pricing.ts'

export type StripeTicket = Ticket & { stripePriceId: string; currency: 'USD' }
type Environment = Record<string, string | undefined>

// Each tier is independently opt-in. Only this year's confirmed details may
// reach Stripe. A partial configuration leaves the program preview available.
export function catalogue(env: Environment = process.env): StripeTicket[] {
  const terms = env.RIW_2027_REFUND_TERMS?.trim()
  if (env.RIW_2027_OPEN !== 'true' || !terms || !env.NUXT_PUBLIC_CONFERENCE_VENUE?.trim()) return []

  return admissions.flatMap(({ id, name, eyebrow }) => {
    const key = 'RIW_2027_' + id.toUpperCase()
    const stripePriceId = env[key + '_PRICE_ID']?.trim()
    const dollars = env[key + '_USD']?.trim()
    const inclusions = env[key + '_INCLUDES']?.trim()
    if (!stripePriceId || !/^price_[a-zA-Z0-9]+$/.test(stripePriceId) ||
        !dollars || !/^[1-9]\d{0,4}$/.test(dollars) || !inclusions || inclusions.length > 500) return []
    return [{ id, name, eyebrow, price: Number(dollars), stripePriceId, currency: 'USD' as const, inclusions, terms }]
  })
}

export function registrationReady(env: Environment = process.env) {
  return ['STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET', 'SUPABASE_URL', 'SUPABASE_SECRET_KEY',
    'RESEND_API_KEY', 'EMAIL_FROM', 'ORGANIZER_EMAIL', 'NUXT_PUBLIC_SITE_URL']
    .every(key => !!env[key]?.trim())
}
