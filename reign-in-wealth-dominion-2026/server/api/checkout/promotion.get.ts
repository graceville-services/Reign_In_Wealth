import { catalogue, registrationReady } from '../../utils/admission.ts'
import { promotionStatus } from '../../utils/ticket-pricing.ts'

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  return registrationReady() && catalogue().length ? promotionStatus() : { enabled: false }
})
