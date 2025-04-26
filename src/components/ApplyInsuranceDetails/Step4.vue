<script setup lang="ts">
import CustomSignaturePad from '@/components/CustomSignaturePad/CustomSignaturePad.vue'
import Steps from '@/components/ApplyInsuranceDetails/Steps.vue'
import Checkbox from '@/components/Checkboxes/Checkbox.vue'
import { defineEmits, ref } from 'vue'

const isAgreeGuideLine = ref(false)
const signature = ref<string | null>(null)
function saveSignature(key: string) {
  signature.value = key
}

const emit = defineEmits(['next', 'back'])

function handleClickNext() {
  if (!isAgreeGuideLine.value) {
    alert('약관에 동의해주세요.')
    return
  }

  if (!signature.value) {
    alert('서명후 저장 해주세요.')
    return
  }

  emit('next', { signature: signature.value })
}

function handleClickBack() {
  emit('back')
}
</script>

<template>
  <div class="px-6 flex flex-col justify-between min-h-[calc(100vh-55px)]">
    <div>
      <Steps :numberOfSteps="6" :currentStep="5" currentStepTitle="약관동의 및 서명" />

      <custom-signature-pad @uploaded="saveSignature" />

      <div class="py-3 px-4 border border-black-04 rounded-[8px] mt-4">
        <label class="flex gap-2.5">
          <Checkbox class="-mt-1" v-model="isAgreeGuideLine" />
          <div class="flex flex-col gap-1">
            <p class="text-black-11 text-xs leading-normal">
              {{ $t('step0.agreeProvideDocument') }}
            </p>
            <!--            <p class="text-black-07 text-xs leading-normal">서울특별시 강남구 테헤란로 123</p>-->
          </div>
        </label>
      </div>

      <div class="flex items-center w-full gap-4 my-6">
        <button class="btn btn-outline flex-1" type="button" @click="handleClickBack">
          {{ $t('common.before') }}
        </button>

        <button
          class="btn btn-primary flex-1"
          type="button"
          @click="handleClickNext"
        >
          {{ $t('common.next2') }}
        </button>
      </div>
    </div>
  </div>
</template>
