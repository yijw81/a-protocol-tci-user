<script setup lang="ts">
import DentistIcon from '@/components/Icons/DentistIcon.vue'
interface Props {
  id?: number
  clinicName?: string
  doctorName?: string
  address?: string
  imageUrl?: string
  selectedId?: null | number
  phoneNumber?: null | number
}

const props = defineProps<Props>()
</script>

<template>
  <div class="py-3 px-4 border border-black-04 rounded-[8px]" :class="{'border-main': selectedId == props.id}">
    <div class="flex gap-4">
      <img :src="props.imageUrl" alt="clinic" class="size-[40px] rounded-[8px]" v-if="props.imageUrl" />
      <div class="flex flex-col gap-2">
        <div class="flex gap-4">
          <span class="text-black-11 text-xs leading-normal">{{ props.clinicName }}</span>
          <div class="flex items-center gap-1">
            <DentistIcon />
            <span class="text-black-11 text-xs leading-normal">{{ props.doctorName }}</span>
          </div>
        </div>
        <p class="text-black-07 text-xs leading-normal">{{ props.phoneNumber }}</p>
        <p class="text-black-07 text-xs leading-normal">{{ props.address }}</p>
      </div>
    </div>
  </div>
</template>
