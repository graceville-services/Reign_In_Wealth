import Stripe from 'stripe'

export function stripeClient(key: string) {
  return new Stripe(key.trim(), {
    httpClient: Stripe.createFetchHttpClient(),
    maxNetworkRetries: 1,
    timeout: 10000,
  })
}
