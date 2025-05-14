<script setup lang="ts">
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc';
import TextField from '@/components/TextField/TextField.vue'
import Select from '@/components/Select/Select.vue'
import ResetIcon from '@/components/Icons/ResetIcon.vue'
import FileInput from '@/components/FileInput/FileInput.vue'
import TciImage from '@/components/Pages/Tci/TciImage.vue'
import { computed, onMounted, ref, toRefs, watch, type Ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { cn } from '@/lib/utils'
import { uploadImage } from '@/utils/uploadImage'
import { eventStore } from '@/stores/Event/eventStore'
import { useTci } from '@/stores/Tci/useTci'
import { useForm } from 'vee-validate'
import { useAuth } from '@/stores/Auth/useAuth'
import type { TciInterface } from '@/types/TciClinicInterface'
import { ROUTERS } from '@/router/paths'
import { useRouter } from 'vue-router'

const {openCropper} = toRefs(eventStore())
const {updateTciPicture, updateTciAttributes, createSelfCheckTci} = useTci()
const {selfCheckTci} = toRefs(useTci())

const { t } = useI18n()
const props = defineProps(['tciClinicId', 'type'])

const tci: Ref<TciInterface | null> = ref(null)

interface SelectOption {
  label: string
  value: string | number
}

enum TCIResult {
  GOOD = 'good',
  CAUTION = 'caution',
  WARNING = 'warning'
}

onMounted(async () => {
})

const tciState: Ref<TCIResult | null> = ref(null)

const emit = defineEmits(['updated-picture'])
const scoreType: Ref<'ai' | 'expert'> = ref('ai')

const { values, setFieldValue } = useForm({
  initialValues: {
    shootingExpertId: -1,
    analysisExpertId: -1,
    expertScores: tci.value?.tciPicture?.score?.scores || [0, 0, 0, 0, 0, 0, 0, 0, 0],
    coordinates: null,
    comment: tci.value?.comment,
  }
})

const reload = ref(0)
const isLoading = ref(false)
async function handleFileUpload(e: Event) {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  try {
    isLoading.value = true // 로딩 시작

    const imageKey = await uploadImage(file, 'tci', 's3')
    await createSelfCheckTci({ url: imageKey })
    reload.value++
  } catch (err) {
    console.error(err)
  } finally {
    isLoading.value = false // 로딩 종료
  }
}

const calculateTciScore = computed(() => {
  let scores: any = null
  if (scoreType.value === 'ai' && tci.value?.tciPicture?.aiResult) {
    scores = tci.value?.tciPicture.aiResult.scores
  } else {
    scores = values.expertScores
  }

  if (scores == null) {
    return -1
  }

  return Math.round((scores.reduce((a, b) => a + b, 0) / 18) * 100);
})

dayjs.extend(utc)
const shootingAt = computed(() => {
  const date = tci.value?.shootingAt || new Date()
  return dayjs.utc(date.toString()).local().format('YYYY-MM-DD');
})

const analysisAt = computed(() => {
  const date = tci.value?.shootingAt || new Date()
  return dayjs.utc(date.toString()).local().format('YYYY-MM-DD');
})

function getStatus(status: number) {
  switch (status) {
    case 0: return t('tci.status.pending')
    case 1: return t('tci.status.processing')
    case 2: return t('tci.status.complete')
    default: return ''
  }
}

const getButtonName = computed(() => {
  return tci.value?.tciPicture ? t('tci.detail.btn.reupload') : t('tci.detail.btn.upload')
})

const getState = computed(() => {
  const totalScore = calculateTciScore.value
  if (totalScore >= 0) {
    if (totalScore < 30) {
      tciState.value = TCIResult.GOOD
      return t('tci.detail.state.normal')
    } else if (totalScore < 60) {
      tciState.value = TCIResult.WARNING
      return t('tci.detail.state.warning')
    } else {
      tciState.value = TCIResult.CAUTION
      return t('tci.detail.state.alert')
    }
  }
  return ''
})

async function checkAi() {
  scoreType.value = 'ai'
}

watch (selfCheckTci, (newVal) => {
  tci.value = newVal
})

const router = useRouter()
</script>

<template>
  <div class="relative">
    <div class="p-4 mt-6 mx-auto flex flex-col gap-4 border rounded border-black-04 w-[360px] h-full max-w-full">
      <div class="flex items-center justify-between h-[38px]">
        <div class="flex gap-2 items-center">
          <span class="text-sm leading-normal text-green-03 underline">{{ tci?.tciNumber }}</span>
          <span class="text-sm"
                :class="cn('badge', {
                'badge-info': tci?.status === 0,
                'badge-primary': tci?.status === 1,
                'badge-success': tci?.status === 2,
              })">
          {{ getStatus(tci?.status) }}
        </span>
        </div>
        <FileInput @change="handleFileUpload" capture="environment" accept="image/*" :button-name="getButtonName" />
      </div>

      <div>
        <TciImage
          :tci-picture="tci?.tciPicture"
          :is-ai="scoreType === 'ai'"
          @update:scores="scoreType === 'expert' ? setFieldValue('expertScores', $event) : null"
          @update:coordinates="scoreType === 'expert' ? setFieldValue('coordinates', $event) : null"
          :key="reload"
        />

        <div class="flex items-center justify-between mt-4 h-[31px]">
          <div class="flex gap-x-2">
            <button class="btn py-[5px] px-2 text-xs"
                    :class="{'btn-primary': scoreType === 'ai', 'btn-secondary': scoreType === 'expert'}"
                    @click="checkAi()">
              {{ $t('tci.detail.btn.ai') }}
            </button>
            <button class="btn py-[5px] px-2 text-xs btn-sceondary" @click="openCropper = true" v-if="scoreType === 'expert'">CROP</button>
          </div>
          <button class="btn bg-white flex items-center gap-1.5 py-[5px] px-2 text-black-08 border-none hover:bg-white shadow-none text-xs leading-normal"
                  v-if="scoreType !== 'ai'">
            {{ $t('tci.detail.btn.reset') }} <ResetIcon />
          </button>
        </div>

        <div class="flex flex-col gap-2 py-[5.5px]">
          <div class="flex items-center justify-between">
            <div class="flex gap-2 items-center">
              <span class="font-semibold text-sm leading-normal text-black-11">{{ $t('tci.detail.tongueHealthScore') }}</span>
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
              <span class="font-medium text-sm leading-normal text-black-11">{{ $t('tci.detail.score') }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="flex gap-4">
        <TextField :label="$t('tci.detail.shootingAt')" class="flex-1" :disabled="true"
                   label-styles="text-xs" input-styles="bg-black-02 disabled:bg-black-02 text-xs"
                   v-model="shootingAt" />
        <TextField :label="$t('tci.detail.updatedAt')" class="flex-1" :disabled="true"
                   label-styles="text-xs" input-styles="bg-black-02 disabled:bg-black-02 text-xs"
                   v-model="analysisAt" />
      </div>
    </div>

    <div class="mt-6 px-10">
      <div class="flex justify-center gap-4">
        <button class="btn btn-outline flex-1" type="button" @click="() => router.push(ROUTERS.HOME)">
          홈으로 이동
        </button>
        <button class="btn btn-primary flex-1" type="button" @click="() => router.push(ROUTERS.APPLY_TCI)">
          TCI 분석 요청하기
        </button>
      </div>
    </div>

    <div v-if="isLoading" class="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
      <div class="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.twitter-cropper {
  max-width: 340px;
  max-height: 464px;
}
</style>
