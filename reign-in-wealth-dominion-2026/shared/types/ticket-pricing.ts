/** All monetary values are integer USD cents, before a code is entered on Stripe. */
export type TicketQuote = {
  ticketId: string
  quantity: number
  currency: 'usd'
  unitAmount: number
  subtotal: number
  /** Kept at zero for compatibility with the previous quote response. */
  discountPerTicket: 0
  discountAmount: 0
  total: number
  /** Codes are entered on Stripe, never applied by this quote endpoint. */
  promoCode: null
}

export const eventCode = 'overtaking-2027'

export const admissions = [
  {
    id: 'regular', name: 'General Admission', eyebrow: 'The main conference',
    description: 'Join us for worship on Friday night and a Saturday of real estate, business and financial education.',
    preview: ['Friday evening · Prophetic Night', 'Saturday · Real estate development, REITs and group homes', 'Stocks, personal finance and business income'],
  },
  {
    id: 'vip', name: 'VIP Admission', eyebrow: 'For women',
    description: 'Start your weekend with Kimona and a small group of women before the main conference begins.',
    preview: ['The General Admission program', 'Friday morning · Identity, mental health and wellness', 'A private space to plan your next financial steps'],
  },
  {
    id: 'gala', name: 'Fundraising Gala', eyebrow: 'Saturday evening',
    description: 'Join us for dinner in support of a school for the children at Save Them Young Orphanage in Ghana.',
    preview: ['December 11 · Evening', 'Dinner and the school project in Ghana'],
  },
] as const

export type Ticket = {
  id: string
  name: string
  eyebrow: string
  price: number
  inclusions: string
  terms: string
}
