import { admissions, type Ticket } from '../../shared/types/ticket-pricing.ts'

type Environment = Record<string, string | undefined>
export type StripeTicket = Ticket & { stripePriceId?: string; currency: 'USD'; venue: string }

export function checkoutOrigin(env: Environment = process.env) {
  // Keep the Stripe return on the preview that created the session.
  const previewHost = env.VERCEL_ENV === 'preview' && (env.VERCEL_BRANCH_URL || env.VERCEL_URL)
  const base = previewHost ? `https://${previewHost}` : env.NUXT_PUBLIC_SITE_URL?.trim()
  if (!base) return ''
  try {
    const url = new URL(base)
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
    if ((url.protocol !== 'https:' && !(local && url.protocol === 'http:')) ||
        url.username || url.password || url.search || url.hash || url.pathname !== '/') return ''
    return url.origin
  } catch {
    return ''
  }
}

export function emailFrom(env: Environment = process.env) {
  return env.EMAIL_FROM?.trim() || env.RESEND_FROM_EMAIL?.trim()
}

export function registrationReady(env: Environment = process.env) {
  return !!checkoutOrigin(env) && !!emailFrom(env) &&
    ['STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET', 'SUPABASE_URL', 'SUPABASE_SECRET_KEY',
      'RESEND_API_KEY', 'ORGANIZER_EMAIL'].every(key => !!env[key]?.trim())
}

// Sandbox keys can exercise the whole flow before venue and terms are final.
// Live sales are an explicit production decision. Never sell on a preview.
export function catalogue(env: Environment = process.env): StripeTicket[] {
  const key = env.STRIPE_SECRET_KEY?.trim() || ''
  const testMode = /^(sk|rk)_test_/.test(key)
  const terms = env.RIW_2027_REFUND_TERMS?.trim() || ''
  const venue = env.NUXT_PUBLIC_CONFERENCE_VENUE?.trim() || ''
  const open = env.RIW_2027_OPEN?.trim().toLowerCase()
  if (open && open !== 'true') return []
  if (!testMode && (!/^(sk|rk)_live_/.test(key) || env.VERCEL_ENV === 'preview' ||
      open !== 'true' || !terms || !venue)) return []

  return admissions.flatMap(({ id, name, eyebrow, price, preview }) => {
    const prefix = 'RIW_2027_' + id.toUpperCase()
    const stripePriceId = env[prefix + '_PRICE_ID']?.trim() || undefined
    const inclusions = env[prefix + '_INCLUDES']?.trim() || (testMode ? preview.join(' · ') : '')
    if (!inclusions || inclusions.length > 500 || venue.length > 500 ||
        (stripePriceId && !/^price_[a-zA-Z0-9]+$/.test(stripePriceId))) return []
    return [{ id, name, eyebrow, price, stripePriceId, currency: 'USD' as const, venue, inclusions, terms, testMode }]
  })
}
