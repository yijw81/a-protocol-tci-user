<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()
</script>

<template>
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M14 4H2M14 6.66667H2M6.66667 9.33333H2M6.66667 12H2"
      stroke="white"
      stroke-linecap="round"
    />
    <path
      d="M9.3335 10L11.6668 12L14.0002 10"
      stroke="white"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<style scoped></style>
