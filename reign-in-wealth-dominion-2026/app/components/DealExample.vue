<script setup lang="ts">
import { Calculator, X } from 'lucide-vue-next'

const dialog = ref<HTMLDialogElement>()
const initial = [
  { label: 'Rent collected', amount: 6000 },
  { label: 'Loan payment', amount: 3100 },
  { label: 'Property taxes', amount: 650 },
  { label: 'Insurance', amount: 250 },
  { label: 'Vacancy allowance', amount: 300 },
  { label: 'Repairs', amount: 400 },
]
const amounts = ref<Array<number | string>>(initial.map(row => row.amount))
const remainder = computed(() => {
  if (amounts.value.some(value => typeof value !== 'number' || !Number.isFinite(value) || value < 0)) return null
  return amounts.value.reduce<number>((total, value, index) =>
    total + (index ? -1 : 1) * Math.round(Number(value) * 100), 0) / 100
})
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
</script>

<template>
  <button class="btn" aria-haspopup="dialog" @click="dialog?.showModal()">
    Try a sample deal <Calculator />
  </button>
  <dialog ref="dialog" aria-labelledby="deal-title" @click.self="dialog?.close()">
    <div class="example">
      <div class="heading">
        <p class="eyebrow">Saturday · Sample deal</p>
        <button class="round" aria-label="Close example" autofocus @click="dialog?.close()"><X /></button>
      </div>
      <h3 id="deal-title">Would you buy this property?</h3>
      <p>Change the monthly figures to see what’s left after costs. These are fictional amounts in US dollars.</p>
      <div class="amounts">
        <label v-for="(row, index) in initial" :key="row.label">
          {{ row.label }}
          <input v-model.number="amounts[index]" type="number" min="0" step="0.01" inputmode="decimal" required>
        </label>
      </div>
      <div class="result" aria-live="polite" aria-atomic="true">
        <template v-if="remainder !== null">
          <span>{{ remainder < 0 ? 'Monthly shortfall' : 'Left each month' }}</span>
          <strong>{{ money.format(Math.abs(remainder)) }}</strong>
        </template>
        <span v-else>Enter a number of zero or more in every field.</span>
      </div>
      <button class="text-link" @click="amounts = initial.map(row => row.amount)">Reset example</button>
    </div>
  </dialog>
</template>

<style scoped>
dialog { width: min(92vw, 560px); max-height: 94dvh; margin: auto; color: var(--text); background: var(--paper); }
.example { padding: clamp(18px, 4vw, 38px); }
.heading, .result { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.round { border-color: var(--rule); }
h3 { margin: 16px 0; }
h3 + p { color: var(--sub); font-size: 15px; }
.amounts { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 22px 0; }
label { display: flex; flex-direction: column; justify-content: end; gap: 4px; font-size: 14px; font-weight: 550; }
input { width: 100%; border: 1px solid #7b8981; background: white; padding: 10px; font-size: 16px; }
.result { background: var(--forest); color: var(--paper); padding: 16px; flex-wrap: wrap; line-height: 1.3; }
.result strong { color: var(--gold); font-size: 22px; overflow-wrap: anywhere; }
.text-link { margin-top: 16px; }
</style>
