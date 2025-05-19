<script setup lang="ts">
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import MobileLayout from '@/layouts/MobileLayout.vue'
import { computed, onMounted, ref, toRefs, watch, type Ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { useForm } from 'vee-validate'

import { cn } from '@/lib/utils'
import { useTci } from '@/stores/Tci/useTci'

import TextField from '@/components/TextField/TextField.vue'
import Select from '@/components/Select/Select.vue'
import ResetIcon from '@/components/Icons/ResetIcon.vue'
import TciImage from '@/components/Tci/TciImage.vue'

const { getSelectedTci } = useTci()
const { selectedTci } = toRefs(useTci())
const { t } = useI18n()
const route = useRoute()

interface SelectOption {
  label: string
  value: string | number
}

enum TCIResult {
  GOOD = 'good',
  CAUTION = 'caution',
  WARNING = 'warning'
}

dayjs.extend(utc)

const tciState: Ref<TCIResult | null> = ref(null)
const expertOptions: Ref<SelectOption[]> = ref([])
const updated = ref(0)
const scoreType = ref<'ai' | 'expert'>('ai')

const { values, setFieldValue } = useForm({
  initialValues: {
    shootingExpertId: null,
    analysisExpertId: null,
    expertScores: [0, 0, 0, 0, 0, 0, 0, 0, 0],
    coordinates: null,
    comment: ''
  }
})

onMounted(async () => {
  const tciClinicId = route.params.clinicId
  const tciId = route.params.tciId
  await getSelectedTci(tciClinicId, tciId)
})

watch(selectedTci, (newVal) => {
  if (newVal) {
    setFieldValue('shootingExpertId', newVal.shootingExpertId)
    setFieldValue('analysisExpertId', newVal.analysisExpertId)
    setFieldValue('expertScores', newVal.tciPicture?.score?.scores || [0, 0, 0, 0, 0, 0, 0, 0, 0])
    setFieldValue('comment', newVal.comment || '')
  }
})

const shootingAt = computed(() => {
  if (!selectedTci.value?.shootingAt) return ''
  return dayjs.utc(selectedTci.value.shootingAt.toString()).local().format('YYYY-MM-DD')
})

const analysisAt = computed(() => {
  if (!selectedTci.value?.tciPicture) return '-'
  if (scoreType.value === 'ai' && selectedTci.value?.tciPicture.aiResult) {
    return dayjs.utc(selectedTci.value.tciPicture.aiResult.createdAt.toString()).local().format('YYYY-MM-DD')
  }
  if (selectedTci.value.status !== 2) return ''
  return dayjs.utc(selectedTci.value.tciPicture.score.createdAt.toString()).local().format('YYYY-MM-DD')
})

const calculateTciScore = computed(() => {
  let scores = scoreType.value === 'ai'
    ? selectedTci.value?.tciPicture?.aiResult?.scores
    : values.expertScores

  if (!scores) return -1

  return Math.round((scores.reduce((a, b) => a + b, 0) / 18) * 100)
})

watch(calculateTciScore, (newScore) => {
  if (newScore >= 0) {
    if (newScore < 30) tciState.value = TCIResult.GOOD
    else if (newScore < 60) tciState.value = TCIResult.WARNING
    else tciState.value = TCIResult.CAUTION
  }
})

const getState = computed(() => {
  if (tciState.value === TCIResult.GOOD) return t('tciDetail.status.normal')
  if (tciState.value === TCIResult.WARNING) return t('tciDetail.status.warning')
  if (tciState.value === TCIResult.CAUTION) return t('tciDetail.status.danger')
  return ''
})

function getStatus(status: number) {
  switch (status) {
    case 0: return t('tciDetail.state.requested')
    case 1: return t('tciDetail.state.completed')
    case 2: return t('tciDetail.state.downloadable')
    default: return ''
  }
}

const getButtonName = computed(() => {
  return selectedTci.value?.tciPicture ? t('tciDetail.btn.reupload') : t('tciDetail.btn.upload')
})

async function saveTci() {
  const data: any = {
    shootingExpertId: values.shootingExpertId,
    analysisExpertId: values.analysisExpertId,
    comment: values.comment
  }
  if (scoreType.value === 'expert') {
    data.scores = values.expertScores
    data.coordinates = values.coordinates
  }
  console.log(data)
}
</script>

<template>
  <MobileLayout :title="$t('applyHistory.issuesDocument')">
    <div class="p-4 flex flex-col gap-4 border rounded border-black-04 w-full mx-auto h-full max-w-full">
      <div class="flex items-center justify-between h-[38px]">
        <div class="flex gap-2 items-center">
          <span class="text-sm leading-normal text-green-03 underline">{{ selectedTci?.tciNumber }}</span>
          <span class="text-sm" :class="cn('badge', {
          'badge-info': selectedTci?.status === 0,
          'badge-primary': selectedTci?.status === 1,
          'badge-success': selectedTci?.status === 2,
        })">
          {{ getStatus(selectedTci?.status) }}
        </span>
        </div>
      </div>

      <div>
        <TciImage :tci-picture="selectedTci?.tciPicture" :is-ai="scoreType === 'ai'" />

        <div class="flex items-center justify-between mt-4 h-[31px]">
          <div class="flex gap-x-2">
            <button class="btn py-[5px] px-2 text-xs" :class="{ 'btn-primary': scoreType === 'ai', 'btn-secondary': scoreType === 'expert' }" @click="scoreType='ai'">
              {{ $t('tciDetail.btn.ai') }}
            </button>
            <button class="btn py-[5px] px-2 text-xs" :class="{ 'btn-primary': scoreType === 'expert', 'btn-secondary': scoreType === 'ai' }" @click="scoreType='expert'">
              {{ $t('tciDetail.btn.direct') }}
            </button>
          </div>
        </div>

        <div class="flex flex-col gap-2 py-[5.5px]">
          <div class="flex items-center justify-between">
            <div class="flex gap-2 items-center">
              <span class="font-semibold text-sm leading-normal text-black-11">{{ $t('tciDetail.tongueHealthScore') }}</span>
              <span :class="cn('badge', {
              'badge-success': tciState === TCIResult.GOOD,
              'badge-warning': tciState === TCIResult.CAUTION,
              'badge-danger': tciState === TCIResult.WARNING
            })">
              {{ getState }}
            </span>
            </div>
            <div class="flex gap-1 items-center">
              <div :class="cn('py-2 px-3 font-semibold text-sm leading-normal badge badge-secondary rounded-none', {
              'badge-success': tciState === TCIResult.GOOD,
              'badge-warning': tciState === TCIResult.CAUTION,
              'badge-danger': tciState === TCIResult.WARNING
            })">
                {{ calculateTciScore !== -1 ? calculateTciScore : '-' }}
              </div>
              <span class="font-medium text-sm leading-normal text-black-11">{{ $t('tciDetail.score') }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="flex flex-col gap-2">
        <div class="flex gap-4">
          <TextField :model-value="shootingAt" :disabled="true" label-styles="m-0 text-xs" input-styles="bg-black-02 disabled:bg-black-02 text-xs" class="flex-1" />
          <TextField :model-value="analysisAt" :disabled="true" label-styles="m-0 text-xs" input-styles="bg-black-02 disabled:bg-black-02 text-xs" class="flex-1" />
        </div>

        <div class="flex gap-4" v-if="scoreType != 'ai'">
          <TextField :model-value="selectedTci?.shootingExpert?.name" :disabled="true" label-styles="m-0 text-xs" input-styles="bg-black-02 disabled:bg-black-02 text-xs" class="flex-1" />
          <TextField :model-value="selectedTci?.analysisExpert?.name" :disabled="true" label-styles="m-0 text-xs" input-styles="bg-black-02 disabled:bg-black-02 text-xs" class="flex-1" />
        </div>
      </div>

      <div class="flex flex-col gap-2">
        <span class="text-black-11 font-semibold text-sm leading-normal">{{ $t('tciDetail.digitalTci') }}</span>
        <TextField v-model="values.comment" :is-text-area="true" :placeholder="$t('tciDetail.digitalTciPlaceholder')" label-styles="text-xs" input-styles="bg-black-02 h-full text-xs" :rows="6" />
      </div>
    </div>
  </MobileLayout>
</template>

<style scoped>
.twitter-cropper {
  max-width: 340px;
  max-height: 464px;
}
</style>
