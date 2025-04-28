<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { useField } from 'vee-validate'
import { cn } from '@/lib/utils'
import { defineProps, toRefs, useId } from 'vue'
import MoreIcon from '@/components/Icons/MoreIcon.vue'
import { useI18n } from 'vue-i18n'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import type { PatientInstitutionInterface } from '@/types/PatientInstitutionInterface'

interface Props {
  patientInstitution: PatientInstitutionInterface
  name: string
  class?: HTMLAttributes['class']
  status: string
  value: any
}

const props = defineProps<Props>()
const { t } = useI18n()

const emits = defineEmits(['menuClicked'])

const id = useId()
const { name } = toRefs(props)
const { checked, handleChange } = useField(name.value ? name.value : (id as string), undefined, {
  type: 'radio',
  checkedValue: props.value
})

const getAge = computed(() => {
  const birth = new Date(props.patientInstitution.birth)
  const now = new Date()
  const age = now.getFullYear() - birth.getFullYear()
  return age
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
            props.patientInstitution.name
          }}</span>
      </div>
      <div class="flex items-center gap-2">
        <!--        <span class="text-green-03 text-xs leading-normal">{{ t('chart-new.common.unspecified') }}</span>-->
        <DropdownMenu>
          <DropdownMenuTrigger class="">
            <button class="size-5 flex items-center justify-center"><MoreIcon /></button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="bottom"
            align="end"
            class="p-2 rounded min-w-[100px] divide-x-0 divide-y-0 shadow-[0px_2px_8px_0px_#A5A5A533]"
          >
            <DropdownMenuItem class="text-black-10 rounded" @click="emits('menuClicked', value, 'cancel')">
              {{ t('applications.treatmentPlan.button.cancel') }}
            </DropdownMenuItem>
            <DropdownMenuItem class="text-black-10 rounded" v-if="status == 'ready'" @click="emits('menuClicked', value, 'accept')">
              {{ t('applications.treatmentPlan.button.accept') }}
            </DropdownMenuItem>
            <DropdownMenuItem class="text-black-10 rounded" v-else-if="status == 'pending'" @click="emits('menuClicked', value, 'delete')">
              {{ t('applications.treatmentPlan.button.delete') }}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
    <div class="mt-2 flex items-center justify-between">
      <span class="text-green-03 text-xs leading-normal"
      >{{ patientInstitution.gender == 0 ? '남자' : '여자' }}/{{ t('applications.age', { age: getAge }) }}</span
      >
      <span class="text-green-03 text-xs leading-normal">{{ props.patientInstitution.phoneNumber }}</span>
    </div>
  </label>
</template>
