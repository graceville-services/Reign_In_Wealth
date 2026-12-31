import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { createServer } from 'node:http'
import { once } from 'node:events'
import * as h3 from 'h3'
import Stripe from 'stripe'
import { useTestProviders } from './provider-fixture.ts'

const localFetch = globalThis.fetch
const state = useTestProviders()
// Provide Nuxt's H3 auto-imports to the route handlers in the standalone Node runner.
Object.assign(globalThis, {
  defineEventHandler: h3.defineEventHandler, setResponseHeader: h3.setResponseHeader, readBody: h3.readBody,
  getQuery: h3.getQuery, createError: h3.createError, getHeader: h3.getHeader, readRawBody: h3.readRawBody,
})
const app = h3.createApp()
app.use('/checkout', (await import('../server/api/checkout.post.ts')).default)
app.use('/status', (await import('../server/api/checkout/status.get.ts')).default)
app.use('/webhook', (await import('../server/api/stripe/webhook.post.ts')).default)
const server = createServer(h3.toNodeListener(app))
server.listen(0, '127.0.0.1')
await once(server, 'listening')
const address = server.address()
assert.ok(address && typeof address === 'object')
const base = 'http://127.0.0.1:' + address.port
after(() => {
  server.close()
  globalThis.fetch = localFetch
})

async function order(ticketId = 'vip') {
  const attemptId = crypto.randomUUID()
  const response = await localFetch(base + '/checkout', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      eventCode: 'overtaking-2027', ticketId, quantity: 2, attemptId,
      attendee: { name: 'Zee & <Guest>', email: 'ZEE@example.org' },
    }),
  })
  const result = await response.json()
  assert.equal(response.status, 200, JSON.stringify(result))
  const params = state.requests.at(-1)!
  assert.equal(params.key, 'overtaking-2027-' + attemptId)
  assert.equal(params.body.get('allow_promotion_codes'), 'false')
  assert.match(params.body.get('line_items[0][price_data][product_data][name]')!, /Overtaking 2027/)
  return state.sessions.get(result.sessionId)
}
function pay(session: any) {
  Object.assign(session, { status: 'complete', payment_status: 'paid', payment_intent: 'pi_' + session.id })
  return session
}
function status(session: any) {
  return localFetch(base + '/status?session_id=' + session.id)
}
function webhook(session: any, type = 'checkout.session.completed', valid = true) {
  const payload = JSON.stringify({ id: 'evt_local', type, data: { object: session } })
  const signature = Stripe.webhooks.generateTestHeaderString({
    payload, secret: valid ? process.env.STRIPE_WEBHOOK_SECRET! : 'wrong',
  })
  return localFetch(base + '/webhook', {
    method: 'POST', body: payload, headers: { 'stripe-signature': signature, 'content-type': 'application/json' },
  })
}

test('unpaid or incorrectly signed requests cannot create orders or send email', async () => {
  const session = await order()
  assert.equal((await (await status(session)).json()).paid, false)
  assert.equal((await webhook(pay(session), undefined, false)).status, 400)
  assert.equal(state.orders.size, 0)
  assert.equal(state.emails.length, 0)
})

test('paid webhook without a browser return saves one order and sends both emails once', async () => {
  const session = pay(await order('regular'))
  assert.equal((await webhook(session)).status, 200)
  assert.equal((await webhook(session)).status, 200)
  const receipt = await status(session)
  assert.match(receipt.headers.get('cache-control')!, /no-store/)
  const result = await receipt.json()
  assert.equal(result.testMode, true)
  assert.equal(result.amountTotal, 50000)
  assert.equal(result.registrationNumber, 'REF-' + session.id)
  assert.equal(state.orders.size, 1)
  assert.equal(state.emails.length, 2)
  assert.deepEqual(state.emails.map(m => m.to[0]).sort(), ['team@example.org', 'zee@example.org'])
  assert.equal(new Set(state.emails.map(m => m.key)).size, 2)
  for (const message of state.emails) {
    assert.match(message.subject, /^\[TEST\]/)
    assert.match(message.html, /Zee &amp; &lt;Guest&gt;/)
    assert.match(message.html, /\$500\.00/)
    assert.doesNotMatch(message.html, /discount|coupon|promo|2026/i)
  }
})

test('concurrent status and webhook requests share the email claims', async () => {
  const session = pay(await order('gala'))
  const before = state.emails.length
  const [first, hook, second] = await Promise.all([status(session), webhook(session), status(session)])
  assert.equal(hook.status, 200)
  assert.deepEqual((await first.json()).emailErrors, [])
  assert.deepEqual((await second.json()).emailErrors, [])
  assert.equal((await webhook(session)).status, 200)
  assert.equal(state.orders.get(session.id).amount_total, 39400)
  assert.equal(state.emails.length - before, 2)
})

test('a failed attendee email is retried with its original key, independently of the organizer', async () => {
  const session = pay(await order())
  const before = state.emails.length
  state.failRecipient = 'zee@example.org'
  assert.equal((await webhook(session)).status, 500)
  assert.ok(state.orders.has(session.id))
  assert.equal(state.emails.length - before, 1)
  state.failRecipient = ''
  assert.equal((await webhook(session)).status, 200)
  const last = state.emails.at(-1)!
  assert.equal(last.to[0], 'zee@example.org')
  assert.equal(state.attempts.filter(k => k === last.key).length, 2)
  assert.equal(state.emails.length - before, 2)
})

test('a database outage prevents confirmation and Stripe retry recovers a delayed payment', async () => {
  const session = pay(await order())
  const before = state.emails.length
  state.rejectWrite = true
  assert.equal((await webhook(session, 'checkout.session.async_payment_succeeded')).status, 500)
  assert.equal(state.emails.length, before)
  state.rejectWrite = false
  assert.equal((await webhook(session, 'checkout.session.async_payment_succeeded')).status, 200)
  assert.equal(state.emails.length - before, 2)
})

test('an unexpected paid total or unrelated checkout cannot trigger admission', async () => {
  const session = pay(await order())
  session.amount_total = 100
  assert.equal((await webhook(session)).status, 500)
  assert.equal((await webhook({ ...session, metadata: {} })).status, 200)
  assert.ok(!state.orders.has(session.id))
})
