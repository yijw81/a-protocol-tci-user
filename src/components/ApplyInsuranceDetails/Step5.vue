<script setup lang="ts">
import Divider from '@/components/Divider/Divider.vue'
import Checkbox from '@/components/Checkboxes/Checkbox.vue'
import Steps from './Steps.vue'
import { defineEmits, onMounted, ref, toRefs } from 'vue'
import { toMoneyFormat } from '@/utils/money'
import { AppliedDocumentState } from '@/types/insurance'
import { useInsuranceDocumentStore } from '@/stores/Insurance/useInsuranceDocument'

const { insuranceDocumentList } = toRefs(useInsuranceDocumentStore())
const emit = defineEmits(['next', 'back'])

function handleClickNext() {
  emit('next')
}

const props = defineProps(['insuranceClaim'])

const calculateTotal = ref(0)
onMounted(() => {
  calculateTotal.value = props.insuranceClaim.docs.reduce((acc, doc) => acc + doc.amount, 0)
})

const isAgreeToPurchase = ref(false)
function getLabelName(id: number) {
  return insuranceDocumentList.value.find((doc) => doc.id === id)?.name || ''
}

function handleClickBack() {
  emit('back')
}
</script>

<template>
  <div class="px-6 flex flex-col justify-between min-h-[calc(100vh-55px)]">
    <div>
      <Steps :numberOfSteps="6" :currentStep="6" :currentStepTitle="$t('step4.guide')" />
      <div class="mt-6 flex flex-col gap-4">
        <div class="py-3 px-4 rounded-[8px] border border-black-04 flex flex-col gap-4">
          <div class="flex flex-col gap-2">
            <div
              class="flex items-center justify-between"
              v-for="(detail, index) in insuranceClaim.docs"
              :key="index"
            >
              <span class="text-black-07 text-sm leading-normal">{{ getLabelName(detail.id) }}</span>
              <span class="text-black-11 text-sm leading-normal">{{
                  $t('common.won', { amount: toMoneyFormat(detail.amount) })
                }}</span>
            </div>
          </div>

          <Divider />
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
                $t('insuranceDocument.payment.total')
              }}</span>
            <span class="text-black-11 text-sm leading-normal font-bold">{{
                $t('common.won', { amount: toMoneyFormat(calculateTotal) })
              }}</span>
          </div>
        </div>
      </div>

      <div class="mt-4 text-xs text-black-08">
        <p class="text-sm font-semibold">
          결제 유의사항
        </p>
        <ul class="mt-2 pl-4">
          <li class="list-disc">이용자가 결제 후 치과에서 접수완료 처리가 되기 전에 환불을 요청한 경우, 전액 환불이 가능합니다.</li>
          <li class="list-disc">단, 치과에서 접수완료 처리가 된 이후에는 서비스 진행이 개시된 것으로 간주하여 환불이 불가합니다.</li>
          <li class="list-disc">또한, 이용자가 요청한 서류가 치과에서 발송된 후에는 서비스가 정상적으로 제공된 것으로 간주되며, 이 경우에도 환불이 불가합니다.</li>
        </ul>
      </div>

      <label class="flex gap-2.5 mt-6">
        <Checkbox class="-mt-1" v-model="isAgreeToPurchase" />
        <p class="text-black-11 text-sm leading-normal">
          {{ $t('step4.agreeToPurchase') }}
        </p>
      </label>
    </div>
    <div class="flex items-center w-full gap-4 my-6">
      <button class="btn btn-outline flex-1" type="button" @click="handleClickBack">
        {{ $t('common.before') }}
      </button>

      <button
        class="btn btn-primary flex-1"
        type="button"
        :disabled="!isAgreeToPurchase"
        @click="handleClickNext"
      >
        {{ $t('step4.guide') }}
      </button>
    </div>
  </div>
</template>
