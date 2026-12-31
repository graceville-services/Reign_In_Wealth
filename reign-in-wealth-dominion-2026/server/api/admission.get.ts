import { catalogue, registrationReady } from '../utils/admission.ts'
import type { Ticket } from '../../shared/types/ticket-pricing.ts'

export default defineEventHandler((event): Ticket[] => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  if (!registrationReady()) return []
  return catalogue().map(({ id, name, eyebrow, price, inclusions, terms, testMode }) =>
    ({ id, name, eyebrow, price, inclusions, terms, testMode }))
})
