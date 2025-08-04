<script setup lang="ts">
import { defineEmits, onMounted, ref, toRefs, watch } from 'vue'

import ClinicInfo from '@/components/ApplyInsuranceDetails/ClinicInfo.vue'
import TextField from '../TextField/TextField.vue'
import { useAuth } from '@/stores/Auth'
import Steps from '@/components/ApplyInsuranceDetails/Steps.vue'
import RadioGroup2 from '@/components/RadioGroup/RadioGroup2.vue'
import Divider from '@/components/Divider/Divider.vue'
import { useTci } from '@/stores/Tci/useTci'

const { fetchUser } = useAuth()
const { user } = toRefs(useAuth())
const { createTciClinic } = useTci()

const props = defineProps({
  tciClaim: {
    type: Object,
    default: () => ({})
  }
})

const patientInfo = ref({
  institutionId: props.tciClaim.institutionId,
  name: '',
  birth: '',
  gender: 0,
  phoneNumber: ''
})

const genderOptions = [
  {
    label: '남성',
    value: 0
  },
  {
    label: '여성',
    value: 1
  }
]

onMounted(async () => {
  if (user.value == null) {
    await fetchUser();
  } else {
    setUserInfo()
  }
})

watch(user, (newVal) => {
  if (newVal != null) {
    setUserInfo()
  }
})

function setUserInfo() {
  patientInfo.value.name = user.value.name
  patientInfo.value.birth = user.value.birth.replaceAll('.', '')
  patientInfo.value.gender = user.value.gender
  patientInfo.value.phoneNumber = user.value.phoneNumber
}

const emit = defineEmits(['next', 'back'])
async function handleClickNext() {
  await createTciClinic(patientInfo.value)
  emit('next', patientInfo.value)
}

function handleClickBack() {
  emit('back')
}
</script>

<template>
  <div class="flex flex-col px-6 justify-between min-h-[calc(100vh-55px)]">
    <div>
      <Steps :numberOfSteps="3" :currentStep="2" currentStepTitle="고객정보입력" />
      <Divider class="my-6 h-2 bg-black-02" />

      <div>
        <section>
          <p class="text-black-11 font-normal text-sm">선택한 치과</p>
          <div class="mt-4">
            <ClinicInfo
              :id="tciClaim?.institution?.id"
              :clinicName="tciClaim?.institution?.name"
              :phoneNumber="tciClaim?.institution?.phoneNumber"
              :doctorName="tciClaim?.institution?.representativeName"
              :address="tciClaim?.institution?.address"
              :selectedId="tciClaim?.institution?.id"
            />
          </div>
        </section>

        <section>
          <TextField
            label="이름"
            placeholder="이름을 입력해주세요."
            class="mt-6"
            v-model="patientInfo.name"
          />

          <TextField
            label="생년월일"
            placeholder="생년월일을 입력해주세요. (예: 1990-01-01)"
            class="mt-6"
            v-model="patientInfo.birth"
          />

          <RadioGroup2
            label="성별"
            class="mt-6"
            :options="genderOptions"
            v-model="patientInfo.gender"
            :key="patientInfo.gender"
          />

          <TextField
            label="연락처"
            placeholder="연락처를 입력해주세요."
            class="mt-6"
            v-model="patientInfo.phoneNumber"
          />
        </section>
      </div>
    </div>

    <div class="flex items-center w-full gap-4 pb-[22px]">
      <button class="btn btn-outline flex-1" type="button" @click="handleClickBack">
        {{ $t('common.before') }}
      </button>
      <button class="btn btn-primary flex-1" type="button" @click="handleClickNext">
        {{ $t('common.next2') }}
      </button>
    </div>
  </div>
</template>
