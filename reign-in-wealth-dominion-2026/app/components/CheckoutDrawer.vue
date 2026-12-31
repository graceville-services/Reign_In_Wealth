<script setup lang="ts">
import { X, ArrowUpRight, Minus, Plus } from 'lucide-vue-next'
import type { Ticket } from '#shared/types/ticket-pricing'
import { site } from '~/data/site'

const props = defineProps<{ ticket: Ticket }>()
const emit = defineEmits<{ close: [] }>()
const { checkout, loading, error } = useTicketCheckout()
const attendeeName = ref('')
const attendeeEmail = ref('')
const quantity = ref(1)
const drawer = ref<HTMLDialogElement>()
onMounted(() => drawer.value?.showModal())

async function submitCheckout() {
  if (loading.value) return
  if (attendeeName.value.trim().length < 2) {
    error.value = 'Please enter your full name.'
    return
  }
  await checkout(props.ticket, quantity.value, {
    name: attendeeName.value.trim(),
    email: attendeeEmail.value.trim().toLowerCase(),
  })
}
</script>

<template>
  <dialog ref="drawer" aria-labelledby="checkout-heading" @close="emit('close')" @cancel="loading && $event.preventDefault()">
    <form @submit.prevent="submitCheckout">
      <div class="line">
        <p class="eyebrow">The Overtaking</p>
        <button type="button" aria-label="Close checkout" :disabled="loading" class="round" @click="drawer?.close()"><X /></button>
      </div>
      <h2 id="checkout-heading">{{ ticket.name }}</h2>
      <p>{{ site.dates }} · ${{ ticket.price }} USD per person</p>
      <p v-if="ticket.testMode" class="test" role="status">Test checkout · No real charge or admission. Use a test card and an inbox you control.</p>
      <p v-if="!ticket.testMode">{{ ticket.inclusions }}</p>
      <div class="line quantity">
        <span>Quantity</span>
        <button type="button" aria-label="Decrease quantity" class="round" :disabled="quantity <= 1 || loading" @click="quantity--"><Minus /></button>
        <span aria-live="polite">{{ quantity }}</span>
        <button type="button" aria-label="Increase quantity" class="round" :disabled="quantity >= 20 || loading" @click="quantity++"><Plus /></button>
      </div>
      <label>Full name
        <input v-model="attendeeName" type="text" autocomplete="name" required minlength="2" maxlength="200" :disabled="loading">
      </label>
      <label>Email address
        <input v-model="attendeeEmail" type="email" autocomplete="email" required maxlength="254" :disabled="loading">
      </label>
      <p>Your confirmation will go to this address.</p>
      <div class="line total" aria-live="polite"><span>Total</span> ${{ ticket.price * quantity }} USD</div>
      <p v-if="ticket.terms">{{ ticket.terms }}</p>
      <p v-if="error" role="alert">{{ error }}</p>
      <button type="submit" class="btn" :disabled="loading">
        {{ loading ? 'Opening secure checkout…' : 'Continue to Stripe' }} <ArrowUpRight />
      </button>
    </form>
  </dialog>
</template>

<style scoped>
dialog { margin-left: auto; height: 100dvh; max-height: none; width: min(100%,520px); max-width: none; background: var(--paper); color: var(--text); }
form { padding: clamp(24px, 4vw, 44px); }
h2 { margin-top: 20px; font-size: 47px; }
.line { display: flex; gap: 14px; align-items: center; }
.line > :first-child { margin-right: auto; }
p:not(.eyebrow) { margin-top: 12px; font-size: 15px; color: var(--sub); }
p.test { background: #efe8d7; color: var(--forest); padding: 12px; }
p[role="alert"] { color: #912510; }
.quantity, .total { margin-top: 24px; font-weight: 600; padding-block: 18px; border-block: 1px solid var(--rule); }
.round { border-color: var(--rule); }
button:disabled { opacity: .48; }
label { display: block; margin-top: 18px; font-weight: 550; font-size: 15px; }
input { display: block; width: 100%; padding: 12px; border: 1px solid #7b8981; background: white; font-size: 16px; margin-top: 5px; }
.btn { margin-top: 26px; width: 100%; }
</style>
