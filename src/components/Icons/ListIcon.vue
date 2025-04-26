<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()
</script>

<template>
  <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M4.66683 4.29166H11.6668M4.66683 7.49999H11.6668M4.66683 10.7083H11.6668M2.3335 4.29166H2.91683M2.3335 7.49999H2.91683M2.3335 10.7083H2.91683"
      stroke="#1F1F1F"
      stroke-width="0.875"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<style scoped></style>
