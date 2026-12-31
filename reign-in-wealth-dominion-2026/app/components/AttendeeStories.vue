<script setup lang="ts">
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { reviews } from '~/data/site'
const current = ref(0)
const { conferenceVipReviewsUrl } = useRuntimeConfig().public
</script>

<template>
  <div class="stories inverse">
    <img src="/2027/5.webp" alt="Women sharing ideas around the table at Reign in Wealth" loading="lazy" width="1536" height="1024">
    <div class="review-inner">
      <p class="eyebrow">Past attendees</p>
      <figure aria-live="polite" aria-atomic="true">
        <blockquote>“{{ reviews[current]!.quote }}”</blockquote>
        <figcaption>{{ reviews[current]!.name }}</figcaption>
      </figure>
      <div class="review-controls">
        <a v-if="conferenceVipReviewsUrl" :href="conferenceVipReviewsUrl" class="text-link">Watch 2026 VIP reviews <ArrowUpRight /></a>
        <NuxtLink v-else to="/stories" class="text-link">Past moments <ArrowUpRight /></NuxtLink>
        <button class="round" aria-label="Previous review" @click="current = (current + reviews.length - 1) % reviews.length"><ArrowLeft /></button>
        <button class="round" aria-label="Next review" @click="current = (current + 1) % reviews.length"><ArrowRight /></button>
      </div>
    </div>
  </div>
</template>
