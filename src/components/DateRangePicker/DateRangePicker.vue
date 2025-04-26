<script setup lang="ts">
import { toRefs, ref, watch } from 'vue'
import { useField } from 'vee-validate'

import type { HTMLAttributes } from 'vue'
import CalendarIcon from '@/components/Icons/CalendarIcon.vue'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { type DateValue, getLocalTimeZone } from '@internationalized/date'
import { dateFormatter } from '@/utils'
import { cn } from '@/utils'
import { CalendarDate } from '@internationalized/date'

interface Props {
  placeholderOfFromInput?: string
  placeholderOfToInput?: string
  label?: string
  nameOfFromInput?: string
  nameOfToInput?: string
  disabled?: boolean
  buttonStyles?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '',
  label: '',
  nameOfFromInput: '',
  nameOfToInput: '',
  disabled: false
})

const { nameOfFromInput, nameOfToInput } = toRefs(props)
const { value: fromDateValue, errorMessage: fromDateErrorMessage } = useField<string>(
  nameOfFromInput,
  undefined,
  {
    syncVModel: true
  }
)
const { value: toDateValue, errorMessage: toDateErrorMessage } = useField<string>(
  nameOfToInput,
  undefined,
  {
    syncVModel: true
  }
)

const fromDate = ref<DateValue>()
const toDate = ref<DateValue>()

function convertDateValueToISOString(dateValue: DateValue) {
  return dateValue.toDate(getLocalTimeZone()).toISOString()
}

watch(fromDateValue, () => {
  if (fromDateValue.value) {
    fromDate.value = new CalendarDate(
      new Date(fromDateValue.value).getFullYear(),
      new Date(fromDateValue.value).getMonth() + 1,
      new Date(fromDateValue.value).getDate()
    )
  } else {
    fromDate.value = undefined
  }
})

watch(fromDate, () => {
  if (fromDate.value) {
    fromDateValue.value = convertDateValueToISOString(fromDate.value)
  } else {
    fromDateValue.value = ''
  }
})

watch(toDateValue, () => {
  if (toDateValue.value) {
    toDate.value = new CalendarDate(
      new Date(toDateValue.value).getFullYear(),
      new Date(toDateValue.value).getMonth() + 1,
      new Date(toDateValue.value).getDate()
    )
  } else {
    toDate.value = undefined
  }
})

watch(toDate, () => {
  if (toDate.value) {
    toDateValue.value = convertDateValueToISOString(toDate.value)
  } else {
    toDateValue.value = ''
  }
})
</script>

<template>
  <div class="flex-1">
    <label
      v-if="props.label.length"
      class="mb-3 block text-sm leading-normal font-normal text-black-08"
    >
      {{ props.label }}
    </label>
    <div class="flex items-center flex-1 gap-x-2">
      <Popover>
        <PopoverTrigger as-child>
          <button
            :class="
              cn(
                'py-2.5 w-full px-2.5 bg-white flex rounded items-center justify-between text-green-03',
                {
                  'text-black-08 ': fromDate,
                  'border-sub_red': fromDateErrorMessage?.length
                },
                props.buttonStyles
              )
            "
            :disabled="props.disabled"
          >
            {{
              fromDate
                ? dateFormatter(fromDate.toDate(getLocalTimeZone()))
                : props.placeholderOfFromInput
            }}
            <CalendarIcon />
          </button>
        </PopoverTrigger>
        <PopoverContent class="w-auto p-0 rounded border-sub_blue03 z-99999">
          <Calendar v-model="fromDate" />
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger as-child>
          <button
            :class="
              cn(
                'py-2.5 w-full px-2.5 bg-white flex items-center rounded justify-between text-green-03',
                {
                  'text-black-08': toDate,
                  'border-sub_red': toDateErrorMessage?.length
                },
                props.buttonStyles
              )
            "
            :disabled="props.disabled"
          >
            {{
              toDate ? dateFormatter(toDate.toDate(getLocalTimeZone())) : props.placeholderOfToInput
            }}
            <CalendarIcon />
          </button>
        </PopoverTrigger>
        <PopoverContent class="w-auto p-0 rounded border-sub_blue03 z-99999">
          <Calendar v-model="toDate" />
        </PopoverContent>
      </Popover>
    </div>
    <p
      v-if="fromDateErrorMessage || toDateErrorMessage"
      class="mt-3 text-sm leading-normal text-sub_red"
    >
      {{ fromDateErrorMessage || toDateErrorMessage }}
    </p>
  </div>
</template>
