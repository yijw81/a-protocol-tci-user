<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps({
  label: String,
  isHtmlLabel: Boolean,
  name: String,
  id: String,
  customClasses: String,
  checked: Boolean
})

const checkboxToggle = ref<boolean>(props.checked)

const emit = defineEmits<{
  (e: 'change', value: boolean): void
}>()

const onChange = (event) => {
  checkboxToggle.value = !checkboxToggle.value
  emit('change', event.target.checked)
}
</script>

<template>
  <div>
    <label :for="id" class="flex cursor-pointer select-none items-center">
      <div class="relative">
        <input type="checkbox" :id="id" class="sr-only" @change="onChange" />
        <div
          :class="checkboxToggle && 'border-primary bg-gray dark:bg-transparent'"
          class="mr-4 flex h-5 w-5 items-center justify-center rounded border"
        >
          <span :class="checkboxToggle && 'bg-primary'" class="h-2.5 w-2.5 rounded-sm"></span>
        </div>
      </div>
      <span v-if="!isHtmlLabel">{{ label }}</span>
      <span class="html-content" v-else v-html="label" />
    </label>
  </div>
</template>
<style lang="postcss">
.html-content {
  a {
    @apply text-primary underline underline-offset-2;
  }
}
</style>
