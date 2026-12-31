/** Checkout totals are always in USD cents. The catalogue lists whole dollars. */
export type TicketQuote = {
  ticketId: string
  quantity: number
  currency: 'usd'
  unitAmount: number
  subtotal: number
  total: number
}

export const eventCode = 'overtaking-2027'
export const pricingVersion = 'overtaking2027-fixed-v1'

export const admissions = [
  {
    id: 'regular', name: 'General Admission', eyebrow: 'The main conference', price: 250,
    description: 'Join us for worship on Friday night and a Saturday of real estate, business and financial education.',
    preview: ['Friday evening · Prophetic Night', 'Saturday · Real estate development, REITs and group homes', 'Stocks, personal finance and business income'],
  },
  {
    id: 'vip', name: 'VIP Admission', eyebrow: 'For women', price: 397,
    description: 'Start your weekend with Kimona and a small group of women before the main conference begins.',
    preview: ['The General Admission program', 'Friday morning · Identity, mental health and wellness', 'A private space to plan your next financial steps'],
  },
  {
    id: 'gala', name: 'Fundraising Gala', eyebrow: 'Saturday evening', price: 197,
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
  testMode: boolean
}
