<script setup lang="ts">
import { ArrowUpRight, Check, Mail } from 'lucide-vue-next'
import { inquire } from '~/data/site'
import { eventCode } from '#shared/types/ticket-pricing'

type Receipt = {
  paid: boolean
  edition?: { title: string; dates: string; venue: string }
  ticketName?: string
  quantity?: number
  attendeeName?: string
  attendeeEmail?: string
  registrationNumber?: string
  emailErrors?: string[]
  amountTotal?: number | null
  testMode?: boolean
  currency?: string
  eventCode?: string
}

useSeo({
  title: 'Registration status — Reign in Wealth Conference',
  description: 'Check your Reign in Wealth registration and payment status.',
  path: '/tickets/success',
})
useSeoMeta({ robots: 'noindex, nofollow', referrer: 'no-referrer' })

const route = useRoute()
const sessionId = String(route.query.session_id || '')
const receipt = ref<Receipt>()
const loading = ref(true)
const error = ref('')
const pending = computed(() => receipt.value?.emailErrors?.includes('attendee'))
const amount = computed(() => {
  const result = receipt.value
  if (typeof result?.amountTotal !== 'number') return ''
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency: result.currency || 'USD',
  }).format(result.amountTotal / 100)
})

let stopped = false
async function verify() {
  if (!sessionId.startsWith('cs_')) {
    error.value = 'This page needs the confirmation link from Stripe.'
    loading.value = false
    return
  }
  loading.value = true
  error.value = ''
  const deadline = Date.now() + 30_000
  let delay = 1200
  try {
    while (!stopped && Date.now() < deadline) {
      try {
        const result = await $fetch<Receipt>('/api/checkout/status', {
          query: { session_id: sessionId }, retry: 0, timeout: 10000,
        })
        if (result.paid) {
          receipt.value = result
          return
        }
      } catch (err: any) {
        if (err?.statusCode === 400) break
      }
      await new Promise(resolve => setTimeout(resolve, delay))
      delay = Math.min(delay * 1.5, 5000)
    }
    error.value = 'We’re still checking your payment. Please don’t pay again. Check your inbox or contact the conference team.'
  } finally {
    loading.value = false
  }
}
onMounted(verify)
onBeforeUnmount(() => { stopped = true })
</script>

<template>
  <section class="receipt inverse subpage">
    <div class="shell" aria-live="polite">
      <template v-if="receipt">
        <Check class="tick" aria-hidden="true" />
        <p class="eyebrow">{{ receipt.edition?.title }}</p>
        <h1>{{ receipt.testMode ? 'Test complete.' : 'You’re in.' }}</h1>
        <p v-if="receipt.testMode">No real charge was made. This test order does not reserve seats.</p>
        <p v-else>Thank you, {{ receipt.attendeeName }}. Your registration is confirmed.</p>

        <dl>
          <div><dt>Registration number</dt><dd>{{ receipt.registrationNumber }}</dd></div>
          <div><dt>Admission</dt><dd>{{ receipt.quantity }} × {{ receipt.ticketName }}</dd></div>
          <div v-if="amount"><dt>{{ receipt.testMode ? 'Test total' : 'Amount paid' }}</dt><dd>{{ amount }}</dd></div>
          <div><dt>Dates</dt><dd>{{ receipt.edition?.dates }}</dd></div>
          <div v-if="receipt.edition?.venue"><dt>Location</dt><dd>{{ receipt.edition.venue }}</dd></div>
        </dl>

        <div class="email">
          <Mail aria-hidden="true" />
          <div v-if="pending">
            <p>We saved your registration. Your email is still pending. Keep the registration number above and don’t pay again.</p>
            <button class="text-link" :disabled="loading" @click="verify">{{ loading ? 'Checking…' : 'Check email status' }}</button>
            <a class="text-link" :href="inquire('Registration ' + receipt.registrationNumber)">Contact the team</a>
          </div>
          <p v-else>Check <strong>{{ receipt.attendeeEmail }}</strong> for your confirmation. If you don’t see it, check your spam folder.</p>
        </div>
        <div class="actions">
          <NuxtLink v-if="receipt.eventCode === eventCode" class="btn btn-gold" to="/#hotel">Hotel &amp; booking <ArrowUpRight /></NuxtLink>
          <NuxtLink class="text-link" to="/">Back home</NuxtLink>
        </div>
      </template>
      <template v-else-if="loading">
        <p class="eyebrow">Registration</p>
        <h1>One moment.</h1>
        <p>We’re confirming your payment with Stripe.</p>
      </template>
      <template v-else>
        <p class="eyebrow">Registration</p>
        <h1>Check your order</h1>
        <p>{{ error }}</p>
        <div class="actions">
          <button v-if="sessionId.startsWith('cs_')" class="btn btn-gold" @click="verify">Check again</button>
          <NuxtLink v-else class="btn btn-gold" to="/tickets">Return to tickets</NuxtLink>
          <a class="text-link" :href="inquire('Help with a registration')">Contact the team <Mail /></a>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
.receipt { min-height: 92svh; display: grid; align-items: center; text-align: center; }
.receipt .shell { max-width: 620px; padding-block: clamp(45px,5vw,75px); overflow-wrap: anywhere; }
.eyebrow, .actions { justify-content: center; }
.eyebrow::before { display: none; }
.tick { margin: 0 auto 20px; width: 49px; height: 49px; padding: 12px; color: var(--gold); border: 1px solid var(--gold); border-radius: 50%; }
h1 { margin: 14px 0 18px; font-size: clamp(55px,6vw,88px); }
dl { border-top: 1px solid var(--rule); margin: 32px 0 24px; }
dl > div { display: flex; align-items: baseline; gap: 12px; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid var(--rule); }
dt { color: var(--sub); font-size: 14px; text-align: left; }
dd { text-align: right; font-weight: 550; }
dl > div:first-child dd { color: var(--gold); letter-spacing: .04em; }
.email { padding: 18px; display: flex; gap: 16px; text-align: left; background: #ffffff0d; color: var(--sub); font-size: 15px; }
.email svg { margin-top: 2px; color: var(--gold); }
.email .text-link { margin: 8px 12px 0 0; }
@media (max-width: 500px) {
  .receipt .shell { max-width: 88vw; }
  dl > div { flex-wrap: wrap; gap: 4px 12px; }
  .email { padding: 15px; gap: 10px; }
}
</style>
