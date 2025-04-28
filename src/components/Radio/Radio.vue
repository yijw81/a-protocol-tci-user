<script setup lang="ts">
import { useId, toRefs, type HTMLAttributes } from 'vue'
import { useField } from 'vee-validate'
import { cn } from '@/utils'

interface Props {
  name?: string
  value: any
  label?: string
  modelValue?: any
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  label: ''
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: any): void
}>()

const id = useId()
const { name } = toRefs(props)
const { checked, handleChange } = useField(name.value ? name.value : id, undefined, {
  type: 'radio',
  checkedValue: props.value,
  syncVModel: true
})
</script>

<template>
  <label
    :for="id"
    :class="cn('flex cursor-pointer select-none items-center text-black-08 font-normal text-base leading-normal', props.class)"
  >
    <div class="w-full relative">
      <input
        type="radio"
        :id="id"
        class="sr-only"
        :name="props.name"
        :value="props.value"
        @change="
          (e) => {
            handleChange(e)
            emit('update:modelValue', props.value)
          }
        "
        :checked="checked"
      />
      <div
        :class="cn(
          'py-2.5 px-4 bg-white rounded font-normal text-xs leading-normal text-black-08 text-center',
          { 'border border-main bg-green-0': checked }
        )"
      >
        {{ props.label }}
      </div>
    </div>
  </label>
</template>
