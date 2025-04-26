<script setup lang="ts">
import { cn } from '@/utils'
interface Props {
  numberOfSteps: number
  currentStep: number
  currentStepTitle: string
}

const props = defineProps<Props>()
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex gap-1.5">
      <div
        :class="
          cn(
            'size-[20px] rounded-full flex items-center justify-center font-semibold text-[0.625rem] leading-normal text-green-03',
            {
              'bg-main text-white': step === props.currentStep
            }
          )
        "
        v-for="step in props.numberOfSteps"
      >
        {{ step }}
      </div>
    </div>
    <span class="font-semibold text-base leading-normal text-black-11">{{
      props.currentStepTitle
    }}</span>
  </div>
</template>
