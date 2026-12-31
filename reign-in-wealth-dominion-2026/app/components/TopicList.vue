<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import type { Topic } from '~/data/site'
defineProps<{ topics: Topic[]; numbered?: boolean; expanded?: boolean }>()
</script>

<template>
  <div class="topics">
    <details v-for="(topic, index) in topics" :key="topic.title" :open="expanded && index === 0">
      <summary>
        <span v-if="numbered" class="number">0{{ index + 1 }}</span>
        {{ topic.title }}
        <Plus :size="21" aria-hidden="true" />
      </summary>
      <div :class="{ indent: numbered }">
        <p v-if="topic.question" class="question">{{ topic.question }}</p>
        <p>{{ topic.body }}</p>
      </div>
    </details>
  </div>
</template>
