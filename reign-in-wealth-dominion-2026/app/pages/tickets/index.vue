<script setup lang="ts">
import { ArrowUpRight, CalendarPlus, Mail, MoveRight } from 'lucide-vue-next'
import { site, inquire } from '~/data/site'
import { admissions, type Ticket } from '#shared/types/ticket-pricing'

useSeo({
  title: 'Tickets — The Overtaking 2027',
  description: 'Compare General and VIP admission and explore the Reign in Wealth Fundraising Gala on December 10–11, 2027.',
  path: '/tickets',
})

const { data, error, refresh } = await useFetch('/api/admission', { default: () => [] as Ticket[] })
const options = computed(() => admissions.map(option => ({
  ...option, ticket: data.value?.find(ticket => ticket.id === option.id),
})))
const selected = ref<Ticket | null>(null)
</script>

<template>
  <div class="subpage tickets">
    <section class="shell section">
      <p class="eyebrow">The Overtaking · {{ site.dates }}</p>
      <h1>Choose <i>your experience</i></h1>
      <div class="ticket-status">
        <p v-if="error" role="alert">
          Ticket information couldn’t load.
          <button class="text-link" @click="refresh()">Try again</button>
        </p>
        <p v-else-if="!data?.length">
          Registration hasn’t opened yet. Preview the weekend below. We’ll post prices, confirmed inclusions and refund terms here before tickets go on sale.
        </p>
        <p v-else>Review the details for each admission before you book. Prices are in US dollars.</p>
        <a class="text-link" href="/overtaking-2027.ics" download><CalendarPlus /> Save the dates</a>
      </div>

      <div class="admissions">
        <article v-for="item in options" :id="item.id" :key="item.id" :class="{ inverse: item.id === 'vip' }">
          <p class="eyebrow">{{ item.eyebrow }}</p>
          <h2>{{ item.name }}</h2>
          <p>{{ item.description }}</p>
          <div v-if="item.ticket" class="inclusions">
            <h3>${{ item.ticket.price }} USD</h3>
            <p>{{ item.ticket.inclusions }}</p>
          </div>
          <ul v-else class="inclusions">
            <li v-for="line in item.preview" :key="line">{{ line }}</li>
          </ul>
          <button v-if="item.ticket" class="btn" :class="{ 'btn-gold': item.id === 'vip' }" @click="selected = item.ticket">
            Get Your Ticket <ArrowUpRight />
          </button>
          <NuxtLink v-else class="text-link" :to="'/#' + (item.id === 'regular' ? 'weekend' : item.id)">
            {{ item.id === 'regular' ? 'See the weekend' : item.id === 'vip' ? 'Explore VIP' : 'About the Gala' }} <MoveRight />
          </NuxtLink>
        </article>
      </div>

      <div class="ticket-note">
        <p v-if="data?.length">{{ data[0]?.terms }}</p>
        <p v-else>We’re confirming how Prophetic Night, LIVFIT, meals and Gala access will be ticketed.</p>
        <a :href="inquire('Ticket information')" class="text-link"><Mail /> Ask about tickets</a>
      </div>
    </section>
    <CheckoutDrawer v-if="selected" :ticket="selected" @close="selected = null" />
  </div>
</template>

<style scoped>
.ticket-status, .ticket-note { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; margin-top: 24px; }
.ticket-status > p, .ticket-note > p { max-width: 680px; color: var(--sub); }
.admissions { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 18px; margin-top: 42px; }
article { border: 1px solid var(--rule); display: flex; flex-direction: column; align-items: start; padding: clamp(24px, 2.5vw, 50px); scroll-margin-top: calc(var(--header) + 18px); }
article:target { outline: 2px solid #bb904e; outline-offset: 3px; }
h2 { font-size: clamp(39px, 3.4vw, 60px); }
h2 + p, .inclusions p, li { font-size: 15px; color: var(--sub); margin-top: 18px; }
.inclusions { margin: 24px 0 36px; padding-top: 10px; width: 100%; border-top: 1px solid var(--rule); }
.inclusions h3 { margin-top: 12px; }
li { display: flex; gap: 12px; line-height: 1.5; margin-top: 14px; }
li::before { content: '✦'; color: var(--accent); font-size: 13px; }
article .btn, article .text-link { margin-top: auto; }
.ticket-note { margin-top: 34px; }
@media(max-width: 955px) {
  .admissions { grid-template-columns: 1fr; gap: 24px; }
  article { padding: 32px; }
}
</style>
