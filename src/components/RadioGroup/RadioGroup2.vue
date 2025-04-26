<script setup lang="ts">
import { useField } from 'vee-validate'
import Radio from '@/components/Radio/Radio.vue'
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'
import { defineProps, toRefs, useId, withDefaults } from 'vue'

interface RadioOption {
  value: any
  label: string
}

interface Props {
  label?: string
  name?: string
  disabled?: boolean
  class?: HTMLAttributes['class']
  labelStyles?: HTMLAttributes['class']
  options: RadioOption[]
  modelValue: any
}

const props = withDefaults(defineProps<Props>(), {
  label: ''
})

const { modelValue } = toRefs(props)

const { name } = toRefs(props)
const id = useId()
const { errorMessage } = useField<string>(name.value ? name.value : (id as string), undefined, {
  syncVModel: true
})
</script>

<template>
  <div :class="cn('w-full flex-1', props.class)">
    <label
      v-if="props.label.length"
      :class="cn('mb-2 text-xs leading-normal text-black-08', props.labelStyles)"
    >
      {{ props.label }}
    </label>
    <div class="flex flex-1 flex-col gap-1 w-full">
      <div class="flex w-full flex-1 items-center gap-x-2">
        <Radio
          v-for="option in options"
          :key="option.value"
          :value="option.value"
          :label="option.label"
          :name="props.name"
          class="flex-1"
          v-model="modelValue"
        />
      </div>
      <p v-if="errorMessage" class="text-xs leading-normal text-sub_red">{{ errorMessage }}</p>
    </div>
  </div>
</template>
