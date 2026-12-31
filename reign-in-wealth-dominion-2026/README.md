# The Overtaking 2027

The fourth annual Reign in Wealth Conference takes place December 10–11, 2027. The Nuxt app stays in its original deployment directory.

## Local checks

Use Node 22.18+ or 24 in the directory containing this README.

```sh
npm ci
npm test
npm run build
npm start
```

Run `npm run dev` for development. The site shows the program, hotel placeholders and prices without credentials. Checkout, webhooks and email need the Node server. The automated tests exercise the Stripe, Supabase and Resend SDKs against simulated HTTP responses, including webhook signatures, concurrent requests, email retries and payment verification. They make no real charges or email deliveries.

## Test a registration

Use a private test deployment with a separate test database and inboxes you control. Stripe test payments still create database records and send real Resend email.

1. Copy `.env.example` to `.env` locally or set the variables in the deployment environment. Set `NUXT_PUBLIC_SITE_URL` to the site origin, including the scheme. Vercel previews use the branch URL when available so the customer returns to the preview.
2. Set `STRIPE_SECRET_KEY` to a sandbox secret key. In the same sandbox, send `checkout.session.completed` and `checkout.session.async_payment_succeeded` to `/api/stripe/webhook`. Set `STRIPE_WEBHOOK_SECRET` to the signing secret for that destination. Stripe needs access to this endpoint. A protected preview may require a webhook-specific protection exception or a Stripe CLI forward to a local server.
3. Set `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `RESEND_API_KEY`, `EMAIL_FROM` and `ORGANIZER_EMAIL`. Use a verified sender. The existing `RESEND_FROM_EMAIL` is also accepted. Keep the existing Supabase `dominion_registrations` table, unique Stripe session ID, registration number and `claim_dominion_email` function. No schema change is required.
4. Leave `RIW_2027_OPEN` and all three optional Price IDs blank for sandbox testing. Restart or redeploy. On `/tickets`, look for **Test Checkout**. Choose a ticket, select the quantity, enter your name and test inbox, then use [Stripe’s test card](https://docs.stripe.com/testing) in the sandbox.
5. Verify the registration number, total, one attendee email and one organizer email marked **[TEST]**. Refresh the receipt and resend the signed webhook. The same registration number should appear with no duplicate messages. Check the Stripe delivery result as well as the page, since the return page can finish registration even if the webhook was blocked.

## Prices and sales

| Admission | USD per person | Optional Stripe Price ID | Live inclusion text |
| --- | ---: | --- | --- |
| General | $250 | RIW_2027_REGULAR_PRICE_ID | RIW_2027_REGULAR_INCLUDES |
| VIP | $397 | RIW_2027_VIP_PRICE_ID | RIW_2027_VIP_INCLUDES |
| Fundraising Gala | $197 | RIW_2027_GALA_PRICE_ID | RIW_2027_GALA_INCLUDES |

The catalogue in `shared/types/ticket-pricing.ts` sets the amounts. By default Stripe receives the 2027 ticket name and price directly. A configured Price ID must belong to the same Stripe mode and match the active one-time USD price. Leave the ID blank to avoid reusing a 2026 product.

Test keys work without confirmed venue or terms. Set `RIW_2027_OPEN=false` to pause all purchases. For approved live sales, use the live keys, set `RIW_2027_OPEN=true`, `NUXT_PUBLIC_CONFERENCE_VENUE` and `RIW_2027_REFUND_TERMS`. Supply confirmed inclusions for each ticket being sold, up to 500 characters. Leave a tier’s inclusions blank to keep its checkout closed. Live sales stay disabled on Vercel previews. Hotel details are optional in both modes.

## Hotel and travel

Fill these public values in the deployment settings and redeploy. Empty values leave visitor-friendly placeholders at `/#hotel` without a booking button.

| Setting | Content |
| --- | --- |
| NUXT_PUBLIC_CONFERENCE_HOTEL_NAME | Hotel name |
| NUXT_PUBLIC_CONFERENCE_HOTEL_ADDRESS | Full address |
| NUXT_PUBLIC_CONFERENCE_HOTEL_RATE | Nightly rate and applicable fees |
| NUXT_PUBLIC_CONFERENCE_HOTEL_BOOKING_INFO | Group code, deadline, phone or instructions |
| NUXT_PUBLIC_CONFERENCE_HOTEL_URL | Confirmed HTTPS booking link |

## Content

Edit the schedule, session topics, attendee quotes and FAQs in `app/data/site.ts` and section copy in `app/pages/index.vue`. The optional school and VIP review links use `NUXT_PUBLIC_CONFERENCE_SCHOOL_URL` and `NUXT_PUBLIC_CONFERENCE_VIP_REVIEWS_URL`. Only use verified URLs.

The previous experience, people, support and FAQ addresses redirect to the matching sections. The archive is at `/stories`. The calendar download uses December 12 as the exclusive end date. The conference photos and silent panel excerpt in `public/2027` come from the existing archive.
