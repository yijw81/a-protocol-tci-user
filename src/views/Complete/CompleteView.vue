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
          <span class="text-black-07 text-xs leading-normal">{{ insuranceClaim?.institution?.name }}</span>
          <span class="text-black-07 text-xs leading-normal">{{ insuranceClaim?.institution?.phoneNumber }}</span>
          <span class="text-black-07 text-xs leading-normal">{{ insuranceClaim?.institution?.address }}</span>
        </div>
      </div>
    </div>
    <RouterLink :to="ROUTERS.HOME" :replace="true">
      <button class="btn btn-primary my-6 w-full">{{ $t('common.check') }}</button>
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { setCookie, getCookie, removeCookie } from '@/utils/cookieUtils'
import { useInsuranceClaimStore } from '@/stores/Insurance/useInsuranceClaimStore'
import { onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ROUTERS } from '@/router/paths'
import CheckIcon from '@/components/Icons/CheckIcon.vue'
import HospitalIcon from '@/components/Icons/HospitalIcon.vue'

const { saveInsuranceClaim } = useInsuranceClaimStore()
const router = useRouter()
const insuranceClaim = ref(null)
const route = useRoute()

onMounted(async () => {
  // const _insuranceClaim = localStorage.getItem('insuranceClaim')
  const _insuranceClaim = getCookie('insuranceClaim')
  if (_insuranceClaim == null) {
    alert('잘못된 접근입니다!!')
    console.error('No insurance claim found in localStorage')
    await router.push('/apply-insurance')
  }

  try {
    insuranceClaim.value = JSON.parse(decodeURIComponent(_insuranceClaim))
    const oid: string = route.query.oid as string
    await saveInsuranceClaim(insuranceClaim.value, oid)
  } catch (e :any) {
    alert('잘못된 접근입니다.')
    console.error(e)
    await router.push('/apply-insurance')
  } finally {
    // localStorage.removeItem('insuranceClaim')
    removeCookie('insuranceClaim')
  }
})
</script>