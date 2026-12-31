// Local HTTP boundary for exercising the real Stripe, Supabase and Resend SDKs.
// Never fall through to external services, even if a developer has live keys.
export function useTestProviders() {
  Object.assign(process.env, {
    STRIPE_SECRET_KEY: 'sk_test_fixture', STRIPE_WEBHOOK_SECRET: 'whsec_local_fixture',
    SUPABASE_URL: 'https://db.example.test', SUPABASE_SECRET_KEY: 'fixture',
    RESEND_API_KEY: 're_fixture', EMAIL_FROM: 'Conference <test@example.org>',
    ORGANIZER_EMAIL: 'team@example.org', NUXT_PUBLIC_SITE_URL: 'http://localhost:3000',
    VERCEL_ENV: '', RIW_2027_OPEN: '', RIW_2027_REFUND_TERMS: '',
    NUXT_PUBLIC_CONFERENCE_VENUE: '',
  })
  for (const key of ['REGULAR', 'VIP', 'GALA']) {
    delete process.env['RIW_2027_' + key + '_PRICE_ID']
    delete process.env['RIW_2027_' + key + '_INCLUDES']
  }

  const state = {
    sessions: new Map<string, any>(),
    orders: new Map<string, any>(),
    emails: [] as any[],
    attempts: [] as string[],
    requests: [] as { body: URLSearchParams; key: string | null }[],
    failRecipient: '',
    rejectWrite: false,
  }

  globalThis.fetch = async (input, init) => {
    const request = new Request(input, init)
    const { hostname, pathname, searchParams } = new URL(request.url)
    const method = request.method
    if (hostname === 'api.stripe.com' && pathname.startsWith('/v1/checkout/sessions')) {
      if (method === 'GET') {
        const session = state.sessions.get(pathname.split('/').pop()!)
        return session ? Response.json(session) : Response.json({ error: { message: 'No such session' } }, { status: 404 })
      }
      const body = new URLSearchParams(await request.text())
      state.requests.push({ body, key: request.headers.get('idempotency-key') })
      const metadata: Record<string, string> = {}
      for (const [field, value] of body) {
        if (field.startsWith('metadata[')) metadata[field.slice(9, -1)] = value
      }
      const amount = Number(body.get('line_items[0][price_data][unit_amount]')) * Number(body.get('line_items[0][quantity]'))
      const id = 'cs_test_fixture' + state.requests.length
      const session = {
        id, metadata, mode: 'payment', currency: 'usd', payment_status: 'unpaid', livemode: false,
        status: 'open', amount_total: amount, amount_subtotal: amount, url: 'https://checkout.stripe.com/c/pay/' + id,
      }
      state.sessions.set(id, session)
      return Response.json(session)
    }
    if (hostname === 'db.example.test') {
      if (pathname === '/rest/v1/rpc/claim_dominion_email') {
        const { p_registration_id, p_kind } = await request.json()
        const row = Array.from(state.orders.values()).find(r => r.id === p_registration_id)
        if (!row || row[p_kind + '_email_sent_at'] || row[p_kind + '_email_claimed_at']) return Response.json(false)
        row[p_kind + '_email_claimed_at'] = new Date().toISOString()
        return Response.json(true)
      }
      if (pathname === '/rest/v1/dominion_registrations') {
        if (method === 'POST') {
          if (state.rejectWrite) return Response.json({ message: 'offline' }, { status: 400 })
          const row = await request.json()
          const id = row.stripe_session_id
          if (!state.orders.has(id)) state.orders.set(id, { ...row, id, registration_number: 'REF-' + id })
          return new Response(null, { status: 201 })
        }
        if (method === 'PATCH') {
          const row = state.orders.get(searchParams.get('id')!.slice(3))
          Object.assign(row, await request.json())
          return new Response(null, { status: 204 })
        }
        return Response.json(state.orders.get((searchParams.get('stripe_session_id') || searchParams.get('id'))!.slice(3)))
      }
    }
    if (hostname === 'api.resend.com' && pathname === '/emails') {
      const email = await request.json()
      const key = request.headers.get('idempotency-key')!
      state.attempts.push(key)
      if (email.to[0] === state.failRecipient) {
        return Response.json({ name: 'validation_error', message: 'Test failure' }, { status: 422 })
      }
      state.emails.push({ ...email, key })
      return Response.json({ id: 'mail-' + state.emails.length })
    }
    throw new Error('Unexpected SDK request to ' + hostname + pathname)
  }
  return state
}
