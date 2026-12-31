import { catalogue } from './admission.ts'
import { eventCode } from '../../shared/types/ticket-pricing.ts'
import type { TicketQuote } from '../../shared/types/ticket-pricing.ts'

export class CheckoutProblem extends Error {
  readonly statusCode: number
  readonly code: string

  constructor(statusCode: number, code: string, message: string) {
    super(message)
    this.name = 'CheckoutProblem'
    this.statusCode = statusCode
    this.code = code
  }
}

export function asObject(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {}
}

export function quoteTicket(input: unknown): TicketQuote {
  const body = asObject(input)
  if (body.eventCode !== eventCode) {
    throw new CheckoutProblem(409, 'EVENT_CHANGED', 'Please refresh the tickets page to see the 2027 program.')
  }
  const ticket = catalogue().find((item) => item.id === body.ticketId)

  if (!ticket) {
    throw new CheckoutProblem(400, 'INVALID_TICKET', 'This admission is not available. Check the tickets page for updates.')
  }

  const quantity = body.quantity
  if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
    throw new CheckoutProblem(400, 'INVALID_QUANTITY', 'Please choose between 1 and 20 tickets.')
  }

  const unitAmount = ticket.price * 100
  if (ticket.currency !== 'USD' || !Number.isSafeInteger(unitAmount) || unitAmount <= 0) {
    throw new CheckoutProblem(503, 'INVALID_CATALOGUE', 'Ticket pricing is temporarily unavailable.')
  }

  const subtotal = unitAmount * quantity
  return {
    ticketId: ticket.id,
    quantity,
    currency: 'usd',
    unitAmount,
    subtotal,
    total: subtotal,
  }
}
