<script setup lang="ts">
import { toRefs, ref, watch, useId } from 'vue'
import { useField } from 'vee-validate'

import type { HTMLAttributes } from 'vue'
import CalendarIcon from '@/components/Icons/CalendarIcon.vue'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { type DateValue, getLocalTimeZone, CalendarDate } from '@internationalized/date'
import { dateFormatter } from '@/utils'
import { cn } from '@/utils'

interface Props {
  placeholder?: string
  label?: string
  name?: string
  disabled?: boolean
  class?: HTMLAttributes['class']
  labelStyles?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '',
  label: '',
  name: '',
  disabled: false
})

const { name } = toRefs(props)
const id = useId()
const { value: selectedValue, errorMessage } = useField<string>(
  name.value ? name.value : (id as string),
  undefined,
  {
    syncVModel: true
  }
)

const selectedDate = ref<DateValue>()

watch(selectedValue, () => {
  if (selectedValue.value) {
    selectedDate.value = new CalendarDate(
      new Date(selectedValue.value).getFullYear(),
      new Date(selectedValue.value).getMonth() + 1,
      new Date(selectedValue.value).getDate()
    )
  } else {
    selectedDate.value = undefined
  }
})

watch(selectedDate, () => {
  if (selectedDate.value) {
    selectedValue.value = convertDateValueToISOString(selectedDate.value)
    isOpen.value = false
  } else {
    selectedValue.value = ''
  }
})

function convertDateValueToISOString(dateValue: DateValue) {
  return dateValue.toDate('UTC').toISOString()
}

const isOpen = ref(false)
</script>

<template>
  <div class="flex-1">
    <label
      v-if="props.label.length"
      :class="cn('mb-4 block text-sm leading-normal text-black-08', props.labelStyles)"
    >
      {{ props.label }}
    </label>
    <Popover v-model:open="isOpen">
      <PopoverTrigger as-child>
        <button
          :class="
            cn(
              'py-2.5 px-3 w-full flex items-center rounded justify-between text-green-03 bg-black-02',
              {
                'text-black-11 ': selectedDate,
                'border-sub_red': errorMessage?.length
              }
            )
          "
          :disabled="props.disabled"
        >
          {{
            selectedDate
              ? dateFormatter(selectedDate.toDate(getLocalTimeZone()))
              : props.placeholder
          }}
          <CalendarIcon />
        </button>
      </PopoverTrigger>
      <PopoverContent class="w-auto p-0 rounded border-sub_blue03 z-99999" side="top" align="end">
        <Calendar v-model="selectedDate" />
      </PopoverContent>
    </Popover>
    <p v-if="errorMessage" class="mt-1 text-xs leading-normal text-text-05">{{ errorMessage }}</p>
  </div>
</template>
