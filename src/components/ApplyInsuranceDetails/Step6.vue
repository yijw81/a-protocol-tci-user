<script setup lang="ts">
import CheckIcon from '@/components/Icons/CheckIcon.vue'
import HospitalIcon from '@/components/Icons/HospitalIcon.vue'

defineProps(['insuranceClaim'])
function moveToHome() {
  location.href = "/"
}
</script>

<template>
  <div class="flex flex-col justify-between min-h-screen px-6">
    <div class="flex flex-col items-center gap-10 justify-center flex-1">
      <div class="flex flex-col items-center gap-6">
        <CheckIcon />
        <p class="text-black-11 font-semibold text-base leading-normal">
          {{ $t('stepComplete.successMessage') }}
        </p>
      </div>
      <div class="px-4 py-3 border border-black-04 rounded-[8px] w-full">
        <div class="flex items-center gap-1">
          <HospitalIcon />
          <span class="text-black-11 font-semibold text-xs leading-normal">{{
              $t('stepComplete.applyAgencyInfo')
            }}</span>
        </div>
        <div class="flex flex-col gap-2 mt-4">
          <span class="text-black-07 text-xs leading-normal">{{ insuranceClaim.institution.name }}</span>
          <span class="text-black-07 text-xs leading-normal">{{ insuranceClaim.institution.phoneNumber }}</span>
          <span class="text-black-07 text-xs leading-normal">{{ insuranceClaim.institution.address }}</span>
        </div>
      </div>
    </div>

    <button class="btn btn-primary my-6 w-full" @click="moveToHome">{{ $t('common.check') }}</button>
  </div>
</template>
