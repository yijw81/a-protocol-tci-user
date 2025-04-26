<script setup lang="ts">
import { toRefs, useId } from 'vue'
import { useField } from 'vee-validate'
import { cn } from '@/utils'
import { Input } from '@/components/ui/input'
import type { HTMLAttributes } from 'vue'
import Textarea from '../ui/textarea/Textarea.vue'

interface Props {
  placeholder?: string
  type?: string
  label?: string
  name?: string
  disabled?: boolean
  class?: HTMLAttributes['class']
  labelStyles?: HTMLAttributes['class']
  inputStyles?: HTMLAttributes['class']
  isTextArea?: boolean
  modelValue?: string | null
  rows?: number
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '',
  label: '',
  type: 'text',
  name: '',
  isTextArea: false,
  rows: 2
})

const emit = defineEmits(['enter'])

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
      :class="cn('mb-4 block text-sm leading-normal text-black-08 ', props.labelStyles)"
    >
      {{ props.label }}
    </label>
    <div class="relative flex-1 w-full">
      <template v-if="!props.isTextArea">
        <Input
          :type="props.type"
          :placeholder="props.placeholder"
          v-model="value"
          @enter="() =>{
          emit('enter')
        }"
          :disabled="props.disabled"
          :class="
          cn(
            'placeholder:text-green-03 placeholder:text-sm w-full flex-1 rounded text-black-08 border-black-04 text-sm bg-whiter py-2 px-3 font-normal outline-none transition disabled:cursor-default disabled:bg-black-02 disabled:text-black-07',
            {
              'border border-sub_red': errorMessage,
            },
            props.inputStyles
          )
        "
        />
        <span class="absolute right-4 absolute top-1/2 transform -translate-y-1/2">
          <slot></slot>
        </span>
      </template>
      <Textarea
        v-else
        :type="props.type"
        :placeholder="props.placeholder"
        v-model="value"
        :disabled="props.disabled"
        :rows="props.rows"
        :class="
          cn(
            'resize-none placeholder:text-green-03 w-full flex-1 rounded-[4px] border-none text-sm text-black-08 bg-black-02 py-2.5 px-3 font-normal outline-none transition disabled:cursor-default disabled:bg-whiter',
            {
              'border border-sub_red ': errorMessage
            },
            props.inputStyles
          )
        "
      />
      <div class="absolute right-3 top-1/2 -translate-y-1/2">
        <!--        <LockIcon v-if="props.type === 'password'" />-->
        <slot name="icon"></slot>
      </div>
    </div>
    <p v-if="errorMessage" class="mt-1 text-xs leading-normal text-text-05">{{ errorMessage }}</p>
  </div>
</template>

<style lang="postcss"></style>
