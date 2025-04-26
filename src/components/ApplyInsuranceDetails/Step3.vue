<script setup lang="ts">
import Steps from './Steps.vue'
import { defineEmits, onMounted, ref, toRefs } from 'vue'
import { toMoneyFormat } from '@/utils/money'
import { AppliedDocumentState } from '@/types/insurance'
import { useInsurance } from '@/stores/Insurance/useInsurance'
import { useInstitution } from '@/stores/Institution/useInstitution'
import { useInsuranceDocumentStore } from '@/stores/Insurance/useInsuranceDocument'
const { insuranceDocumentList } = toRefs(useInsuranceDocumentStore())

const props = defineProps(['insuranceClaim'])
const emit = defineEmits(['next', 'back'])

const { insuranceList } = useInsurance()
const { institutionList } = useInstitution()

const insurance = ref(insuranceList.find((insurance) => insurance.id == props.insuranceClaim.insuranceId))
const institution = ref(institutionList.find((institution) => institution.id == props.insuranceClaim.institutionId))

onMounted(() => {
  console.log(props.insuranceClaim)
})


function handleClickNext() {
  emit('next')
}

function handleClickBack() {
  emit('back')
}

function claimReason(reason: number | null) {
  switch (reason) {
    case 0:
      return '질병'
    case 1:
      return '상해'
    default:
      return props.insuranceClaim.claimReasonEtc
  }
}

const banks = [
  { name: '카카오뱅크', image: '/images/banks/kakao-bank.png', value: 'kakao-bank' },
  { name: 'NH농협', image: '/images/banks/nh-nonghyup.png', value: 'nh-nonghyup' },
  { name: 'KB국민', image: '/images/banks/kb-kookmin.png', value: 'kb-kookmin' },
  { name: '토스뱅크', image: '/images/banks/toss-bank.png', value: 'toss-bank' },
  { name: '신한', image: '/images/banks/shinhan.png', value: 'shinhan' },
  { name: '우리', image: '/images/banks/we.png', value: 'we' },
  { name: 'IBK기업', image: '/images/banks/ibk-enterprise.png', value: 'ibk-enterprise' },
  { name: '하나', image: '/images/banks/one.png', value: 'one' },
  { name: '새마을', image: '/images/banks/new-village.png', value: 'new-village' },
  { name: '부산', image: '/images/banks/busan.png', value: 'busan' },
  { name: 'iM뱅크(대구)', image: '/images/banks/im-bank.png', value: 'im-bank' },
  { name: '케이뱅크', image: '/images/banks/k-bank.png', value: 'k-bank' },
  { name: '신협', image: '/images/banks/shinhyup.png', value: 'shinhyup' },
  { name: '우체국', image: '/images/banks/post-office.png', value: 'post-office' },
  { name: 'SC제일', image: '/images/banks/sc-first.png', value: 'sc-first' },
  { name: '경남', image: '/images/banks/busan.png', value: 'kyongnam' },
  { name: '광주', image: '/images/banks/jeonbuk.png', value: 'gwangju' },
  {
    name: '수협',
    image: '/images/banks/fishery-cooperative.png',
    value: 'fishery-cooperative'
  },
  { name: '전북', image: '/images/banks/jeonbuk.png', value: 'jeonbuk' },
  { name: 'SBI저축', image: '/images/banks/sbi-savings.png', value: 'sbi-savings' },
  { name: '제주', image: '/images/banks/shinhan.png', value: 'jeju' },
  { name: '씨티', image: '/images/banks/citi.png', value: 'citi' },
  { name: 'KDB산업', image: '/images/banks/kdb-industry.png', value: 'kdb-industry' },
  {
    name: '산림조합',
    image: '/images/banks/forestry-cooperative.png',
    value: 'forestry-cooperative'
  }
]
function getBankName(bankCode: string) {
  const bank = banks.find((bank) => bank.value === bankCode)
  return bank?.name || ''
}
</script>

<template>
  <div class="px-6 flex flex-col justify-between min-h-[calc(100vh-55px)]">
    <div>
      <Steps :numberOfSteps="6" :currentStep="4" :currentStepTitle="$t('step3.guide')" />

      <div class="mt-6 flex flex-col gap-4">
        <span class="text-black-11 text-sm leading-normal">{{
          $t('insuranceDocument.billingInfo')
        }}</span>
        <div class="py-3 px-4 rounded-[8px] border border-black-04 flex flex-col gap-2">
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
              $t('insuranceDocument.insuranceCompany')
            }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
                insurance?.name
            }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
              $t('insuranceDocument.dentalClinic')
            }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
                insuranceClaim.institution?.name
            }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
              $t('insuranceDocument.insuredPerson')
            }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
                insuranceClaim?.depositorName
            }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
              $t('insuranceDocument.mobile')
            }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
              insuranceClaim?.contact
            }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
              $t('insuranceDocument.occurrenceDate')
            }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
                insuranceClaim?.occurrenceDate?.split('T')[0]
            }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
              $t('insuranceDocument.accidentType')
            }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
                claimReason(insuranceClaim?.claimReason || 0)
            }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
              $t('insuranceDocument.bankName')
            }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
              getBankName(insuranceClaim?.bankName)
            }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
              $t('insuranceDocument.accountNumber')
            }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
                insuranceClaim?.accountNumber
            }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
              $t('insuranceDocument.depositor')
            }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
                insuranceClaim?.depositorName
            }}</span>
          </div>
        </div>
      </div>

      <div class="mt-6 flex flex-col gap-4" v-if="insuranceClaim.docs.length > 0">
        <span class="text-black-11 text-sm leading-normal">{{ $t('step3.requestDocument') }}</span>
        <div class="py-3 px-4 rounded-[8px] border border-black-04 flex flex-col gap-2">
          <div
            class="flex items-center justify-between"
            v-for="(doc, index) in insuranceClaim.docs"
            :key="index"
          >
            <span class="text-black-07 text-sm leading-normal">{{ doc.name }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
              $t('common.won', { amount: toMoneyFormat(insuranceDocumentList.find((d) => d.id == doc.id)?.price || 0) })
            }}</span>
          </div>
        </div>
        <p class="text-black-07 text-xs leading-normal">{{ $t('step3.note') }}</p>
      </div>
    </div>
    <div class="flex items-center w-full gap-4 my-6">
      <button class="btn btn-outline flex-1" type="button" @click="handleClickBack">
        {{ $t('common.before') }}
      </button>
      <button class="btn btn-primary flex-1" type="button" @click="handleClickNext">
        {{ $t('common.next2') }}
      </button>
    </div>
  </div>
</template>
