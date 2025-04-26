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
      class="flex cursor-pointer select-none items-center text-gray03 font-normal text-base leading-normal"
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
        <div
          :class="checked && 'border-0 bg-sub_blue03'"
          class="flex h-4 w-4 items-center justify-center rounded-[3px] border bg-white border-gray03"
        >
          <span :class="checked && '!opacity-100'" class="opacity-0">
            <svg
              width="17"
              height="17"
              viewBox="0 0 17 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="0.685156"
                y="0.899756"
                width="15.2"
                height="15.2"
                rx="2.8"
                fill="#E2E8F0"
                stroke="#3348F2"
                stroke-width="0.8"
              />
              <path
                d="M12.3582 6.06131L12.3586 6.06101L12.35 6.05219C12.2056 5.90258 11.9732 5.90225 11.8284 6.0512L7.61457 10.2834L5.55302 8.20749C5.40817 8.05846 5.17577 8.05876 5.03127 8.2084C4.88952 8.3552 4.88952 8.58673 5.03127 8.73352L5.03126 8.73353L5.03284 8.73512L7.14933 10.8664C7.27437 10.9954 7.44482 11.0597 7.6028 11.0597C7.77453 11.0597 7.93267 10.9939 8.05621 10.8664L12.3224 6.58161C12.4799 6.43566 12.4787 6.20686 12.3582 6.06131ZM7.67112 10.3404L7.67032 10.3396C7.6706 10.3398 7.67085 10.3401 7.67111 10.3404L7.67112 10.3404Z"
                fill="#3C50E0"
                stroke="#3C50E0"
                stroke-width="0.32"
              />
            </svg>
          </span>
        </div>
      </div>
      <span class="ml-2" v-if="label.length">
        {{ label }}
      </span>
    </label>
  </div>
</template>
