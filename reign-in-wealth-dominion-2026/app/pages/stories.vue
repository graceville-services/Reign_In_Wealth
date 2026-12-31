<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { gallery, reviews } from '~/data/site'
useSeo({
  title: 'Past Moments — Reign in Wealth Conference',
  description: 'Photos, a panel clip and personal reflections from past Reign in Wealth gatherings.',
  path: '/stories',
  image: '/2027/exp9.webp',
  alt: 'Past Reign in Wealth guests gathered for a group photograph',
})
</script>

<template>
  <div class="subpage">
    <div class="shell section">
      <p class="eyebrow">Reign in Wealth · The archive</p>
      <h1>Inside <i>the room</i></h1>
      <div class="gallery">
        <img v-for="photo in gallery" :key="photo.src" :src="photo.src" :alt="photo.alt" loading="lazy">
      </div>
      <section class="split">
        <div>
          <h2>In their <i>own words</i></h2>
          <figure v-for="review in reviews" :key="review.name">
            <blockquote>“{{ review.quote }}”</blockquote>
            <figcaption>{{ review.name }} · Previous attendee</figcaption>
          </figure>
        </div>
        <figure>
          <video src="/2027/panel.mp4" controls muted playsinline preload="metadata" aria-label="Silent footage of a past panel" />
          <figcaption>A Reign in Wealth panel · Silent clip</figcaption>
        </figure>
      </section>
      <NuxtLink class="btn" to="/#weekend">Explore the 2027 Weekend <ArrowRight /></NuxtLink>
    </div>
  </div>
</template>
