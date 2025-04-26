<template>
  <div></div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useInsuranceClaimStore } from '@/stores/Insurance/useInsuranceClaimStore'
import { getCookie } from '@/utils/cookieUtils'
const { saveInsuranceClaim } = useInsuranceClaimStore()

const insuranceClaim = ref(null)

const route = useRoute()
const router = useRouter()

onMounted(async () => {
  const _insuranceClaim = getCookie('insuranceClaim')
  if (_insuranceClaim == null) {
    alert('잘못된 접근입니다.')
    await router.push('/apply-insurance')
  }

  const status = route.query.status
  const code = route.query.code
  const message = route.query.msg
  if (status && Number(status) == 0) {
    try {
      insuranceClaim.value = JSON.parse(decodeURIComponent(_insuranceClaim))

      const oid: string = route.query.oid as string
      await saveInsuranceClaim(insuranceClaim.value, oid)
    } catch (e :any) {
      alert('잘못된 접근입니다.')
      console.error(e)
      await router.push('/apply-insurance')
    } finally {
      localStorage.removeItem('insuranceClaim')
    }
    router.push('/payment/complete')
  } else if (code && code == '01') {
    router.push('/apply-insurance')
  } else {
    router.push(`/apply-insurance?msg=${message}`)
  }
})
</script>