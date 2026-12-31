import assert from 'node:assert/strict'
import { test } from 'node:test'
import { catalogue, checkoutOrigin, registrationReady } from '../server/utils/admission.ts'
import { registrationEdition } from '../server/utils/registration-edition.ts'

const testSettings = { STRIPE_SECRET_KEY: 'sk_test_fixture' }
const live = {
  STRIPE_SECRET_KEY: 'sk_live_fixture',
  RIW_2027_OPEN: 'true',
  NUXT_PUBLIC_CONFERENCE_VENUE: 'Test Hall',
  RIW_2027_REFUND_TERMS: 'Test terms',
  RIW_2027_REGULAR_INCLUDES: 'Confirmed General program',
}

test('sandbox can test all three fixed prices without hotel, venue, prices or policy', () => {
  const tickets = catalogue({ ...testSettings, RIW_2027_VIP_USD: '99' })
  assert.deepEqual(tickets.map(t => [t.id, t.price]), [['regular', 250], ['vip', 397], ['gala', 197]])
  assert.ok(tickets.every(t => t.testMode && !t.stripePriceId && t.inclusions))
  assert.deepEqual(catalogue({ ...testSettings, RIW_2027_OPEN: 'false' }), [])
  assert.equal(registrationReady(testSettings), false)
})

test('live sales require explicit approval and confirmed terms, venue and inclusions per ticket', () => {
  assert.deepEqual(catalogue({}), [])
  assert.deepEqual(catalogue(live).map(t => t.id), ['regular'])
  for (const key of ['RIW_2027_OPEN', 'RIW_2027_REFUND_TERMS', 'NUXT_PUBLIC_CONFERENCE_VENUE', 'RIW_2027_REGULAR_INCLUDES']) {
    assert.deepEqual(catalogue({ ...live, [key]: '' }), [])
  }
  assert.deepEqual(catalogue({ ...live, VERCEL_ENV: 'preview' }), [])
  assert.deepEqual(catalogue({ ...live, RIW_2027_REGULAR_PRICE_ID: 'broken' }), [])
})

test('Stripe returns to the matched preview and accepts the configured alternate sender', () => {
  const env = { ...testSettings, VERCEL_ENV: 'preview', VERCEL_URL: 'sample.vercel.app',
    NUXT_PUBLIC_SITE_URL: 'https://site.example', SUPABASE_URL: 'https://example.test', SUPABASE_SECRET_KEY: 'fixture',
    STRIPE_WEBHOOK_SECRET: 'test', RESEND_API_KEY: 'test', RESEND_FROM_EMAIL: 'test@example.org', ORGANIZER_EMAIL: 'team@example.org' }
  assert.equal(checkoutOrigin(env), 'https://sample.vercel.app')
  assert.equal(checkoutOrigin({ ...env, VERCEL_ENV: 'production' }), 'https://site.example')
  assert.equal(registrationReady(env), true)
  assert.equal(registrationReady({ ...env, RESEND_API_KEY: '' }), false)
})

test('legacy receipts retain their original edition', () => {
  assert.equal(registrationEdition({ eventCode: 'overtaking-2027' }).dates, 'December 10–11, 2027')
  assert.equal(registrationEdition({ ticketId: 'vip' }).title, 'Dominion 2026')
})
