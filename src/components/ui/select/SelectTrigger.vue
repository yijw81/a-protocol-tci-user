<script setup lang="ts">
import { type HTMLAttributes, computed } from 'vue'
import { SelectIcon, SelectTrigger, type SelectTriggerProps, useForwardProps } from 'radix-vue'
import { cn } from '@/lib/utils'

const props = defineProps<SelectTriggerProps & { class?: HTMLAttributes['class'] }>()

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props

  return delegated
})

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <SelectTrigger
    v-bind="forwardedProps"
    :class="
      cn(
        'flex w-full items-center justify-between rounded border border-sub_blue03 bg-white px-3 py-2.5 text-xs leading-normal text-green-03 placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 [&>span]:truncate text-start',
        props.class
      )
    "
  >
    <slot />
    <slot name="icon">
      <SelectIcon as-child>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.1564 3.88631C10.2041 3.8412 10.2603 3.80594 10.3216 3.78253C10.383 3.75912 10.4484 3.74803 10.514 3.74989C10.5797 3.75175 10.6443 3.76652 10.7043 3.79336C10.7642 3.82019 10.8183 3.85858 10.8634 3.90631C10.9085 3.95405 10.9437 4.0102 10.9672 4.07157C10.9906 4.13293 11.0017 4.1983 10.9998 4.26396C10.9979 4.32961 10.9832 4.39425 10.9563 4.45419C10.9295 4.51413 10.8911 4.5682 10.8434 4.61331L6.34338 8.86331C6.25054 8.95108 6.12763 8.99998 5.99988 8.99998C5.87212 8.99998 5.74921 8.95108 5.65638 8.86331L1.15588 4.61331C1.10709 4.5685 1.0677 4.51444 1.03999 4.45428C1.01228 4.39412 0.996798 4.32905 0.994446 4.26285C0.992094 4.19665 1.00292 4.13065 1.02629 4.06867C1.04966 4.00669 1.08512 3.94998 1.1306 3.90181C1.17607 3.85365 1.23067 3.81501 1.29121 3.78813C1.35174 3.76124 1.41702 3.74666 1.48324 3.74522C1.54947 3.74377 1.61532 3.7555 1.67697 3.77973C1.73862 3.80395 1.79484 3.84018 1.84237 3.88631L5.99988 7.81231L10.1564 3.88631Z"
            fill="#595959"
          />
        </svg>
      </SelectIcon>
    </slot>
  </SelectTrigger>
</template>
