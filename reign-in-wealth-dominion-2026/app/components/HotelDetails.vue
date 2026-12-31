<script setup lang="ts">
import { ArrowUpRight, BedDouble, CalendarDays } from 'lucide-vue-next'

const {
  conferenceHotelName: name,
  conferenceHotelAddress: address,
  conferenceHotelRate: rate,
  conferenceHotelBookingInfo: bookingInfo,
  conferenceHotelUrl,
} = useRuntimeConfig().public

const bookingUrl = computed(() => {
  try {
    const url = new URL(conferenceHotelUrl)
    return url.protocol === 'https:' ? url.href : ''
  } catch { return '' }
})
</script>

<template>
  <div id="hotel">
    <div>
      <BedDouble aria-hidden="true" />
      <div>
        <h3>{{ name || 'Conference hotel' }}</h3>
        <p v-if="address">{{ address }}</p>
        <p v-if="rate">{{ rate }}</p>
        <p v-if="!name && !address && !rate">Hotel details and room rates will be posted here.</p>
      </div>
    </div>
    <div>
      <CalendarDays aria-hidden="true" />
      <div>
        <h3>Room booking</h3>
        <p v-if="bookingInfo">{{ bookingInfo }}</p>
        <a v-if="bookingUrl" class="text-link" :href="bookingUrl" target="_blank" rel="noopener noreferrer">
          Book your room <ArrowUpRight />
        </a>
        <p v-else-if="!bookingInfo">We’ll share the booking link and reservation deadline here.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
#hotel { margin-top: 32px; border-block: 1px solid var(--rule); }
#hotel > div { display: flex; gap: 18px; padding: 20px 0; }
#hotel > div + div { border-top: 1px solid var(--rule); }
#hotel > div > svg { color: var(--accent); margin-top: 4px; }
h3 { font: 400 28px/1.15 var(--font-serif); }
p { font-size: 15px; color: var(--sub); margin-top: 6px; overflow-wrap: anywhere; }
.text-link { margin-top: 9px; }
</style>
