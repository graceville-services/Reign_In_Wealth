<script setup lang="ts">
import { ArrowDown, ArrowLeft, ArrowRight, CalendarDays, MapPin, Play, Wheat, X } from 'lucide-vue-next'
import { site, copy } from '~/data/site'

const slides = [
  { src: '/2027/harvest.webp', alt: 'Ripe wheat catching the morning light' },
  { src: '/2027/1.webp', alt: 'Worship at a past Reign in Wealth gathering' },
  { src: '/2027/5.webp', alt: 'Women in conversation at a Reign in Wealth table' },
]
const current = ref(0)
const reel = ref<HTMLDialogElement>()
const player = ref<HTMLVideoElement>()
function step(by: number) {
  current.value = (current.value + by + slides.length) % slides.length
}
function watchPanel() {
  reel.value?.showModal()
  if (player.value) {
    player.value.currentTime = 0
    player.value.play().catch(() => { /* The native controls also support manual playback. */ })
  }
}
</script>

<template>
  <section class="hero inverse" aria-labelledby="event-name">
    <Transition name="dissolve">
      <img :key="current" class="hero-bg" :class="{ people: current !== 0 }" :src="slides[current]!.src"
           :alt="slides[current]!.alt" fetchpriority="high">
    </Transition>
    <div class="shell hero-wrap">
      <div class="hero-copy">
        <p class="eyebrow">4th Annual Reign in Wealth Conference</p>
        <h1 id="event-name"><i>The</i> Overtaking</h1>
        <p class="tagline">{{ copy.tagline }}</p>
        <div class="event-details">
          <span><CalendarDays /> {{ site.dates }}</span>
          <a href="#travel"><MapPin /> United States</a>
        </div>
        <div class="actions">
          <a class="btn btn-gold" href="#experience">Explore the Weekend <ArrowDown /></a>
          <button class="play-btn" aria-haspopup="dialog" @click="watchPanel">
            <span class="round"><Play :size="15" fill="currentColor" /></span>
            <span><span class="watch">Watch </span>Highlights</span>
          </button>
        </div>
      </div>
      <div class="hero-base">
        <blockquote>
          <Wheat :size="25" />
          <span>“The plowman shall overtake the reaper.”</span>
          <cite>Amos 9:13, KJV</cite>
        </blockquote>
        <div class="slides" role="group" aria-label="Conference images">
          <span class="counter" aria-live="polite" aria-atomic="true">
            0{{ current + 1 }}<span class="track"><span :style="{ width: (current + 1) / slides.length * 100 + '%' }" /></span>03
            <span class="sr-only">{{ slides[current]!.alt }}</span>
          </span>
          <button class="round" aria-label="Previous image" @click="step(-1)"><ArrowLeft /></button>
          <button class="round" aria-label="Next image" @click="step(1)"><ArrowRight /></button>
        </div>
      </div>
    </div>

    <dialog ref="reel" class="reel" aria-label="Conference highlights" @close="player?.pause()" @click.self="reel?.close()">
      <div class="reel-title">
        <span>Inside Reign in Wealth</span>
        <button class="round" aria-label="Close highlights" autofocus @click="reel?.close()"><X /></button>
      </div>
      <video ref="player" src="/2027/panel.mp4" controls muted playsinline preload="none"
             aria-label="Silent footage of a panel at a previous Reign in Wealth conference" />
      <div class="reel-caption">
        <span>From a previous panel · Silent clip</span>
        <NuxtLink to="/stories" class="text-link" @click="reel?.close()">More moments <ArrowRight /></NuxtLink>
      </div>
    </dialog>
  </section>
</template>
