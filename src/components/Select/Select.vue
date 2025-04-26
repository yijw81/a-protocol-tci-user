<script setup lang="ts">
import { toRefs, useId } from 'vue'
import { useField } from 'vee-validate'
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectGroup,
  SelectValue,
  SelectItem
} from '@/components/ui/select'
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils'

interface Props {
  placeholder?: string
  label?: string
  name?: string
  disabled?: boolean
  class?: HTMLAttributes['class']
  labelStyles?: HTMLAttributes['class']
  inputStyles?: HTMLAttributes['class']
  modelValue?: any
  options: {
    value: string | number
    label: string
  }[]
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '',
  label: '',
  name: '',
  disabled: false
})

const { name } = toRefs(props)
const id = useId()
const { value, errorMessage } = useField<string>(
  name.value ? name.value : (id as string),
  undefined,
  {
    syncVModel: true
  }
)
</script>

<template>
  <div :class="cn('flex-1', props.class)">
    <label
      v-if="props.label.length"
      :class="cn('mb-4 block text-sm leading-normal text-black-08', props.labelStyles)"
    >
      {{ props.label }}
    </label>
    <div class="flex-1 w-full">
      <Select v-model="value" :name="name" :disabled="props.disabled">
        <SelectTrigger
          :class="
            cn(
              'flex-1 w-full  text-green-03 border border-transparent bg-black-02 text-sm leading-normal',
              {
                'text-black-11': value
              },
              props.inputStyles
            )
          "
        >
          <SelectValue :placeholder="props.placeholder" class="text-sm" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem :value="option.value" v-for="(option, index) in options" :key="index">
              {{ option.label }}
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <p v-if="errorMessage" class="mt-1 text-xs leading-normal text-text-05">{{ errorMessage }}</p>
    </div>
  </div>
</template>
