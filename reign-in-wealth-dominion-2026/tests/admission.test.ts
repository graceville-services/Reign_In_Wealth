import assert from 'node:assert/strict'
import { test } from 'node:test'
import { example } from './catalogue-fixture.ts'
import { catalogue, registrationReady } from '../server/utils/admission.ts'
import { promotionStatus } from '../server/utils/ticket-pricing.ts'

test('unconfirmed or legacy settings cannot open 2027 sales or promotions', () => {
  assert.deepEqual(catalogue({ DOMINION_PROMO_ENABLED: 'true' }), [])
  assert.equal(registrationReady(example), false)
  for (const key of ['RIW_2027_OPEN', 'RIW_2027_REFUND_TERMS', 'NUXT_PUBLIC_CONFERENCE_VENUE']) {
    assert.deepEqual(catalogue({ ...example, [key]: '' }), [])
  }
  assert.equal(promotionStatus({}).enabled, false)
})

test('unconfirmed or malformed tickets stay closed independently', () => {
  for (const value of ['', 'NaN', '-1', '0', '10.99', '1e3']) {
    assert.deepEqual(catalogue({ ...example, RIW_2027_GALA_USD: value }).map(t => t.id), ['regular', 'vip'])
  }
  assert.deepEqual(catalogue({ ...example, RIW_2027_VIP_INCLUDES: '', RIW_2027_GALA_PRICE_ID: 'bad' }).map(t => t.id), ['regular'])
})

test('receipts use the paid edition and its original confirmed details', async () => {
  const { registrationEdition } = await import('../server/utils/registration-edition.ts')
  const details = registrationEdition({ eventCode: 'overtaking-2027', venue: 'Original address', inclusions: 'Original benefits' })
  assert.equal(details.title, 'The Overtaking 2027')
  assert.equal(details.venue, 'Original address')
  assert.equal(details.inclusions, 'Original benefits')
  assert.equal(details.dates, 'December 10–11, 2027')
  assert.equal(registrationEdition({ ticketId: 'vip' }).title, 'Dominion 2026')
})
