<script setup lang="ts">
import { setCookie, getCookie, removeCookie } from '@/utils/cookieUtils'
import Step0 from '@/components/ApplyTci/Step0.vue'
import Step1 from '@/components/ApplyTci/Step1.vue'
import Step2 from '@/components/ApplyTci/Step2.vue'
import MobileLayout from '@/layouts/MobileLayout.vue'

import { onMounted, ref, toRefs } from 'vue'
import { useAuth } from '@/stores/Auth/useAuth'
import { useRoute, useRouter } from 'vue-router'

const { fetchUser } = useAuth()
const { user } = toRefs(useAuth())

const currentStep = ref(0)

const router = useRouter()
const tciClaim = ref({
  institution: null,
  institutionId: -1,
})

function nextClicked(params={}) {
  tciClaim.value = { ...tciClaim.value, ...params }
  currentStep.value++
}

const route = useRoute()
onMounted(async () => {
  await fetchUser()
})
</script>

<template>
  <MobileLayout
    :title="currentStep === 0 ? $t('step00.title') : $t('step1.title')"
    :show-back-button="currentStep < 1"
    :show-header="currentStep < 7"
    :key="currentStep"
  >
    <Step0 @next="(values) => nextClicked(values)" v-show="currentStep === 0" />
    <Step1 @next="(values) => nextClicked(values)" @back="currentStep--" v-show="currentStep === 1" :tci-claim="tciClaim" />
    <Step2 v-show="currentStep === 2" :tci-claim="tciClaim" />
  </MobileLayout>
</template>
