import { catalogue } from '../server/utils/admission.ts'

// Node's test runner isolates these settings from other test files.
export const example = {
  STRIPE_SECRET_KEY: 'sk_test_fixture',
  RIW_2027_OPEN: 'true',
  NUXT_PUBLIC_CONFERENCE_VENUE: 'Test venue',
  RIW_2027_REFUND_TERMS: 'Test policy',
  RIW_2027_REGULAR_PRICE_ID: 'price_mockGeneral',
  RIW_2027_REGULAR_INCLUDES: 'Conference',
  RIW_2027_VIP_PRICE_ID: 'price_mockVIP',
  RIW_2027_VIP_INCLUDES: 'Conference and VIP',
  RIW_2027_GALA_PRICE_ID: 'price_mockGala',
  RIW_2027_GALA_INCLUDES: 'Gala',
}

Object.assign(process.env, example)
export const tickets = catalogue()
