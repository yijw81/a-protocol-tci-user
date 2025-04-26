<script setup lang="ts">
import { useId, toRefs } from 'vue'
import { useField } from 'vee-validate'
import type { InputType } from 'vee-validate'
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils'

interface Props {
  name?: string
  checkedValue?: any
  uncheckedValue?: any
  label?: string
  modelValue?: any
  type?: InputType
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  checkedValue: true,
  uncheckedValue: false,
  type: 'checkbox'
})

const id = useId()
const { name, type } = toRefs(props)
const { checked, handleChange } = useField(name.value ? name.value : (id as string), undefined, {
  type: type.value,
  checkedValue: props.checkedValue,
  uncheckedValue: props.uncheckedValue,
  syncVModel: true
})
</script>

<template>
  <div :class="cn(props.class)">
    <label
      :for="id"
      class="flex cursor-pointer select-none items-center text-black-08 font-normal text-base leading-normal"
    >
      <div class="relative">
        <input
          :type="type"
          :id="id"
          class="sr-only"
          :value="checkedValue"
          :checked="checked"
          @change="handleChange"
        />
        <svg
          v-if="checked"
          width="30"
          height="30"
          viewBox="0 0 30 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="8" y="8" width="14" height="14" rx="2" fill="#3CB5B2" />
          <path
            d="M18.765 12.2047C19.0661 12.4892 19.0797 12.9638 18.7953 13.265L14.5453 17.765C14.4061 17.9123 14.2133 17.997 14.0107 17.9999C13.8081 18.0028 13.6129 17.9236 13.4697 17.7803L11.2197 15.5303C10.9268 15.2374 10.9268 14.7626 11.2197 14.4697C11.5126 14.1768 11.9874 14.1768 12.2803 14.4697L13.9846 16.174L17.7047 12.235C17.9891 11.9339 18.4638 11.9203 18.765 12.2047Z"
            fill="white"
          />
        </svg>

        <svg
          v-else
          width="30"
          height="30"
          viewBox="0 0 30 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="8.5" y="8.5" width="13" height="13" rx="1.5" stroke="#BFBFBF" />
        </svg>
      </div>
      <span class="text-black-11 text-sm leading-normal" v-if="label.length">
        {{ label }}
      </span>
    </label>
  </div>
</template>
