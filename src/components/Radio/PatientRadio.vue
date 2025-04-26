<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { useField } from 'vee-validate'
import { cn } from '@/lib/utils'
import { defineProps, toRefs, useId } from 'vue'
import { PatientStatus, type Patient } from '@/types/Patient'
import MoreIcon from '@/components/Icons/MoreIcon.vue'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

interface Props {
  patient: Patient
  name: string
  class?: HTMLAttributes['class']
  value: any
}

const props = defineProps<Props>()

const id = useId()
const { name } = toRefs(props)
const { checked, handleChange } = useField(name.value ? name.value : (id as string), undefined, {
  type: 'radio',
  checkedValue: props.value
})
</script>

<template>
  <label
    :for="id"
    :class="
      cn(
        'cursor-pointer select-none rounded-[8px] bg-white border border-black-04 p-4 flex flex-col gap-2',
        { 'border-main bg-green-0': checked },
        props.class
      )
    "
  >
    <input
      :id="id"
      type="radio"
      class="hidden"
      :name="props.name"
      :value="props.value"
      @change="handleChange"
    />

    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div class="rounded-full bg-main size-1.5"></div>
        <span class="font-semibold text-sm leading-normal text-black-11">{{
          props.patient.name
        }}</span>
      </div>
      <div class="flex items-center gap-2">
        <span class="text-green-03 text-xs leading-normal">{{
          props.patient.assignedHygienist
            ? props.patient.assignedHygienist
            : $t('common.unspecified')
        }}</span>
        <DropdownMenu>
          <DropdownMenuTrigger class="">
            <button class="size-5 flex items-center justify-center"><MoreIcon /></button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="bottom"
            align="end"
            class="p-2 rounded min-w-[213px] divide-x-0 divide-y-0 shadow-[0px_2px_8px_0px_#A5A5A533]"
          >
            <DropdownMenuItem
              v-if="props.patient.status !== PatientStatus.ACCEPTED"
              class="text-black-10 rounded"
              >{{ $t('treatmentPlan.changeToAccepted') }}</DropdownMenuItem
            >
            <DropdownMenuItem
              v-if="props.patient.status !== PatientStatus.ANALYSIS_WAITING"
              class="text-black-10 rounded"
              >{{ $t('treatmentPlan.changeToAnalysisWaiting') }}</DropdownMenuItem
            >
            <DropdownMenuItem
              v-if="props.patient.status !== PatientStatus.ANALYSIS_COMPLETED"
              class="text-black-10 rounded"
              >{{ $t('treatmentPlan.changeToAnalysisComplete') }}</DropdownMenuItem
            >
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
    <div class="flex items-center justify-between">
      <span class="text-green-03 text-xs leading-normal"
        >{{ props.patient.gender }}/{{ $t('common.age', { age: props.patient.age }) }}</span
      >
      <span class="text-green-03 text-xs leading-normal">{{ props.patient.phone }}</span>
    </div>
  </label>
</template>
