<script setup lang="ts">
import { Menu, X, ArrowUpRight, Instagram } from 'lucide-vue-next'
import { site } from '~/data/site'

const links = [
  ['Experience', '/#experience'],
  ['VIP', '/#vip'],
  ['Prophetic Night', '/#prophetic-night'],
  ['Sessions', '/#sessions'],
  ['Gala', '/#gala'],
  ['Travel', '/#travel'],
] as const

const menu = ref<HTMLDialogElement>()
const scrolled = ref(false)
const route = useRoute()
const onScroll = () => { scrolled.value = window.scrollY > 32 }
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div>
    <a class="skip-link" href="#content">Skip to content</a>
    <header class="masthead" :class="{ solid: scrolled || route.path !== '/' }">
      <div class="shell navigation">
        <ConferenceLogo />
        <nav class="desktop-nav" aria-label="Main">
          <NuxtLink v-for="[label, url] in links" :key="url" :to="url">{{ label }}</NuxtLink>
        </nav>
        <div class="header-actions">
          <NuxtLink to="/tickets" class="btn btn-gold">View Tickets <ArrowUpRight /></NuxtLink>
          <button class="hamburger" aria-label="Open menu" aria-haspopup="dialog" @click="menu?.showModal()"><Menu /></button>
        </div>
      </div>
    </header>

    <dialog ref="menu" class="menu-panel" aria-label="Conference navigation">
      <div class="shell">
        <div class="navigation">
          <ConferenceLogo @click="menu?.close()" />
          <button class="round" autofocus aria-label="Close menu" @click="menu?.close()"><X /></button>
        </div>
        <nav aria-label="Mobile">
          <NuxtLink
            v-for="[label, url] in [...links, ['Tickets', '/tickets'], ['FAQs', '/#faq']]"
            :key="url" :to="url" @click="menu?.close()"
          >{{ label }} <ArrowUpRight /></NuxtLink>
        </nav>
        <p>{{ site.dates }} · United States</p>
      </div>
    </dialog>

    <main id="content" tabindex="-1"><slot /></main>

    <footer class="footer inverse">
      <div class="shell">
        <div class="footer-main">
          <ConferenceLogo />
          <nav aria-label="Footer">
            <NuxtLink to="/#host">Your host</NuxtLink>
            <NuxtLink to="/stories">Past moments</NuxtLink>
            <NuxtLink to="/#support">Partner with us</NuxtLink>
            <NuxtLink to="/#faq">FAQs</NuxtLink>
          </nav>
          <a :href="'mailto:' + site.email">{{ site.email }}</a>
        </div>
        <div class="footer-base">
          <span>© 2027 Reign in Wealth Inc.</span>
          <a :href="site.instagram" aria-label="Reign in Wealth on Instagram"><Instagram :size="20" /></a>
        </div>
      </div>
    </footer>
  </div>
</template>
