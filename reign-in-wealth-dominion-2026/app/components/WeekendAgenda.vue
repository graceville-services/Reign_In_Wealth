<script setup lang="ts">
import { ArrowDownRight, CalendarPlus } from 'lucide-vue-next'
import { weekend } from '~/data/site'
</script>

<template>
  <section id="weekend" class="section agenda">
    <div class="shell">
      <div class="section-heading">
        <h2>The weekend <i>at a glance</i></h2>
        <a class="text-link" href="/overtaking-2027.ics" download><CalendarPlus /> Add to calendar</a>
      </div>
      <div class="split days">
        <article v-for="day in weekend" :key="day.day">
          <h3>{{ day.day }} <span>{{ day.date }}</span></h3>
          <a v-for="item in day.events" :key="item.id" :href="'#' + item.id">
            <span>{{ item.time }}</span>
            <span>{{ item.title }}<small>{{ item.group }}</small></span>
            <ArrowDownRight :size="19" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
