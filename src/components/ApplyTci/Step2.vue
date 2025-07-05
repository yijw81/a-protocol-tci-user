<script setup lang="ts">
import Divider from '@/components/Divider/Divider.vue'
import { useAuth } from '@/stores/Auth'
import { computed, onMounted, ref, toRefs } from 'vue'
import ClinicInfo from '@/components/ApplyInsuranceDetails/ClinicInfo.vue'
import { useRouter } from 'vue-router'
import Steps from '@/components/ApplyInsuranceDetails/Steps.vue'

const { fetchUser } = useAuth()
const { user } = toRefs(useAuth())

const router = useRouter()

const props = defineProps(['tciClaim'])
onMounted(async () => {
  if (!user.value) {
    await fetchUser()
  }
})

function moveToHome() {
  location.href = 'https://scentdiah.com'
}

</script>

<template>
  <div class="px-6 flex flex-col min-h-[calc(100vh-55px)]">
    <Steps :numberOfSteps="3" :currentStep="3" currentStepTitle="AI 구강검진 요청완료" />
    <Divider class="my-6 h-2 bg-black-02" />

    <div class="text-center">
      <img src="@/assets/images/apply/apply-image1.png" class="w-[100px] h-[100px] mb-6 text-center mx-auto mt-[50px]" />
      <p class="font-semibold text-base mt-6"> {{ user?.name }} 님,</p>
      <p class="font-normal text-sm text-main mt-4"> {{ tciClaim?.institution?.name }}에 접수 요청이 완료되었습니다. </p>

      <div class="mt-4">
        <ClinicInfo
          :id="tciClaim?.institution?.id"
          :clinicName="tciClaim?.institution?.name"
          :doctorName="tciClaim?.institution?.representativeName"
          :address="tciClaim?.institution?.address"
          :selectedId="tciClaim?.institution?.id"
        />
      </div>

      <button class="btn btn-primary w-200px mx-auto mt-[30px]" type="button" @click="moveToHome">
        홈으로 바로가기
      </button>
    </div>
  </div>
</template>