<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { useVModel } from '@vueuse/core'
import { cn } from '@/utils'

const props = defineProps<{
  defaultValue?: string | number
  modelValue?: string | number
  class?: HTMLAttributes['class']
}>()

const emits = defineEmits<{
  (e: 'update:modelValue', payload: string | number): void,
  (e: 'enter'): void
}>()

const modelValue = useVModel(props, 'modelValue', emits, {
  passive: true,
  defaultValue: props.defaultValue
})
</script>

<template>
  <input
    v-model="modelValue"
    @keydown.enter="$emit('enter')"
    :class="
      cn(
        'flex w-full rounded border-[1.5px] focus-visible:outline-none text-gray03 border-sub_blue03 bg-white px-[22px] py-[13px] text-base leading-normal file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-sub_blue04 disabled:cursor-not-allowed disabled:bg-sub_blue01',
        props.class
      )
    "
  />
</template>

<style scoped>
/* Hide the increment and decrement buttons on inputs of type number */
/* Chrome, Safari, Edge, Opera */
input[type='number']::-webkit-inner-spin-button,
input[type='number']::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* Firefox */
input[type='number'] {
  -moz-appearance: textfield;
}

/* Microsoft Edge and IE */
input[type='number']::-ms-clear,
input[type='number']::-ms-reveal {
  display: none;
}
</style>
