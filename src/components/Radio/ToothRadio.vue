<script setup lang="ts">
import { useId, toRefs, computed, type HTMLAttributes } from 'vue'
import { useField } from 'vee-validate'
import { cn } from '@/utils'

interface Props {
  name?: string
  value: any
  label?: string
  modelValue?: any
  class?: HTMLAttributes['class']
  isTopTooth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  isTopTooth: false
})

const id = useId()
const { name } = toRefs(props)
const { checked, handleChange } = useField(name.value ? name.value : (id as string), undefined, {
  type: 'radio',
  checkedValue: props.value,
  syncVModel: true
})
</script>

<template>
  <label
    :for="id"
    :class="
      cn(
        'flex cursor-pointer select-none items-center text-gray03 font-normal text-base leading-normal',
        props.class
      )
    "
  >
    <div class="w-full relative">
      <input
        type="radio"
        :id="id"
        class="sr-only"
        :name="props.name"
        :value="props.value"
        @change="handleChange"
      />
      <div class="relative h-[123px]">
        <img :src="`./teeth/tooth${props.value}.png`" alt="checked" class="w-auto h-full" />

        <svg
          v-if="checked"
          :class="
            cn('absolute top-2 left-1/2 transform -translate-x-1/2', {
              'bottom-2 top-auto': props.isTopTooth
            })
          "
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="16" height="16" rx="2.28571" fill="#3CB5B2" />
          <path
            d="M12.303 4.80552C12.6471 5.13056 12.6626 5.67305 12.3376 6.01721L7.48044 11.1601C7.32143 11.3284 7.10107 11.4253 6.86952 11.4286C6.63797 11.4319 6.41494 11.3414 6.25119 11.1776L3.67976 8.6062C3.34503 8.27146 3.34503 7.72875 3.67976 7.39402C4.0145 7.05928 4.55721 7.05928 4.89195 7.39402L6.83972 9.34179L11.0913 4.84014C11.4163 4.49599 11.9588 4.48049 12.303 4.80552Z"
            fill="white"
          />
        </svg>
      </div>
    </div>
  </label>
</template>
