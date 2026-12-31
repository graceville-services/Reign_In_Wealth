# The Overtaking 2027

The 4th Annual Reign in Wealth Conference takes place December 10–11, 2027. The Nuxt application stays in its existing deployment directory.

## Run and verify

Use Node 22.18+ or 24. Run these commands from the directory containing this README.

```sh
npm ci
npm run dev
npm run test:promo
npm run build
npm start
```

The public program and ticket preview work without any credentials. Use the Node server for checkout, webhooks and email. Copy `.env.example` to `.env` for local development only. Supply environment variables at runtime in production.

## Content and media

- Edit the schedule, topics, attendee quotes and FAQs in `app/data/site.ts`. The introduction, VIP and travel sections live in `app/pages/index.vue`. Ticket previews live in `shared/types/ticket-pricing.ts`.
- `/experience`, `/people`, `/support` and `/faq` redirect to their sections. `/stories` is the photo archive. `/tickets` compares admissions. The all-day calendar file uses December 12 as its exclusive end date.
- The harvest visual is new. The conference photos and silent panel excerpt in `public/2027` are optimized copies of the existing archive. The attendee quotes are general past feedback. Only set the VIP review link for the confirmed 2026 recording.
- Enter the full 2027 address in `NUXT_PUBLIC_CONFERENCE_VENUE`. The hotel, school project and review URLs are optional HTTPS links. The school and partnership enquiries go to the existing organizer inbox until a dedicated school link is supplied.

## Opening ticket sales

1. Confirm the agenda, VIP hours, admission benefits, LIVFIT, meal arrangements, Gala access and refund terms with the organizer. Update the preview copy and the tentative timing notes accordingly.
2. Set the 2027 venue, refund terms, public HTTPS origin and server credentials listed in `.env.example`. Set `EMAIL_FROM` to an approved Reign in Wealth sender. Keep the existing Supabase registrations table, email claim function and Stripe webhook at `/api/stripe/webhook`. No schema change is needed.
3. For each admission being sold, set the three matching values for `REGULAR` (General Admission), `VIP` or `GALA`. Use the whole dollar price in USD, the new one-time Stripe Price ID and a plain-language summary of the confirmed inclusions (up to 500 characters). Leave Gala blank if it is bundled. The old Stripe prices, hotel and promotion settings are never used for new orders.
4. Test first in staging with Stripe test mode. Set `RIW_2027_OPEN=true`, restart and verify the drawer, payment, order record and receipt. Verify past sessions still display their original year. Use the live credentials, live prices and flag only once the organizer approves sales. Leave the flag off to keep the preview online without accepting payments.
5. The optional fixed discount is off by default. Only for an approved $100-per-order campaign, supply `RIW_2027_PROMO_CODE`, run `npm run stripe:promo:setup -- --check`, review the products and mode, then use `--apply` once and enable `RIW_2027_PROMO_ENABLED`. The setup requires every configured price to exceed the discount.
