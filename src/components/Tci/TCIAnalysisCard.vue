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
import { useExpertInstitution } from '@/stores/Institution/useExpertInstitution'
import { uploadImage } from '@/utils/uploadImage'
import { eventStore } from '@/stores/Event/eventStore'
import { useTci } from '@/stores/Tci/useTci'
import { useForm } from 'vee-validate'
import { useAuth } from '@/stores/Auth/useAuth'

const { fetchExpertInstitutions } = useExpertInstitution()
const {expertInstitutions} = toRefs(useExpertInstitution())
const {openCropper} = toRefs(eventStore())
const {updateTciPicture, updateTciAttributes} = useTci()
const {expert} = toRefs(useAuth())
const {fetchExpert} = useAuth()

const { t } = useI18n()
const props = defineProps(['tci', 'tciClinicId'])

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
  await fetchExpertInstitutions()
  if (expert.value == null) {
    await fetchExpert()
  }
})

const tciState: Ref<TCIResult | null> = ref(null)
const updated = ref(0)
const expertOptions: Ref<SelectOption[]> = ref([])
watch(expertInstitutions, (newValue) => {
  expertOptions.value = newValue.map((item) => ({
    label: item.expert.name,
    value: item.expert.id
  }))
  updated.value++
})

const scoreType: Ref<'ai', 'expert'> = ref('ai')
async function handleFileUpload(e: Event) {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  const imageKey = await uploadImage(file, 'tci', 's3')
  await updateTciPicture(props.tci.id, imageKey)
}

const calculateTciScore = computed(() => {
  let scores: any = null
  if (scoreType.value === 'ai' && props.tci.tciPicture?.aiResult) {
    scores = props.tci.tciPicture.aiResult.scores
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
  if (!props.tci.shootingAt) return ''

  return dayjs.utc(props.tci.shootingAt.toString()).local().format('YYYY-MM-DD');
})

const analysisAt = computed(() => {
  if (props.tci.tciPicture) {
    if (scoreType.value === 'ai' && props.tci.tciPicture.aiResult) {
      return dayjs.utc(props.tci.tciPicture.aiResult.createdAt.toString()).local().format('YYYY-MM-DD');
    } else {
      if (props.tci.status !== 2) return ''

      return dayjs.utc(props.tci.tciPicture.score.createdAt.toString()).local().format('YYYY-MM-DD');
    }
  }

  return '-'
})

function getStatus(status: number) {
  switch (status) {
    case 0:
      return t('tci.status.pending')
    case 1:
      return t('tci.status.processing')
    case 2:
      return t('tci.status.complete')
    default:
      return ''
  }
}

const getButtonName = computed(() => {
  if (props.tci.tciPicture) {
    return t('tci.detail.btn.reupload')
  } else {
    return t('tci.detail.btn.upload')
  }
})

const getState = computed(() => {
  const totalScore = calculateTciScore.value
  if (totalScore >= 0) {
    if (totalScore < 30) {
      // good
      tciState.value = TCIResult.GOOD
      return t('tci.detail.state.normal')
    } else if (totalScore < 60) {
      // normal
      tciState.value = TCIResult.WARNING
      return t('tci.detail.state.warning')
    } else {
      //bad
      tciState.value = TCIResult.CAUTION
      return t('tci.detail.state.alert')
    }
  }

  return ''
})

const { values, setFieldValue } = useForm({
  initialValues: {
    shootingExpertId: props.tci.shootingExpertId,
    analysisExpertId: props.tci.analysisExpertId,
    expertScores: props.tci.tciPicture?.score?.scores || [0, 0, 0, 0, 0, 0, 0, 0, 0],
    coordinates: null,
    comment: props.tci.comment,
  }
})

async function saveTci() {
  const data = {
    shootingExpertId: values.shootingExpertId,
    analysisExpertId: values.analysisExpertId,
    comment: values.comment
  }

  if (scoreType.value === 'expert') {
    data['scores'] = values.expertScores
    data['coordinates'] = values.coordinates
  }

  console.log(data)
  await updateTciAttributes(props.tciClinicId, props.tci.id, data)
}

async function checkAi() {
  scoreType.value = 'ai'
}

watch(expert, (newValue) => {
  if (newValue) {
    if (values.shootingExpertId == null) {
      setFieldValue('shootingExpertId', newValue.id)
    }

    if (values.analysisExpertId == null) {
      setFieldValue('analysisExpertId', newValue.id)
    }
  }
})
</script>

<template>
  <div class="p-4 flex flex-col gap-4 border rounded border-black-04 w-[360px] h-full max-w-full">
    <div class="flex items-center justify-between h-[38px]">
      <div class="flex gap-2 items-center">
        <span class="text-sm leading-normal text-green-03 underline">{{
            tci.tciNumber
          }}</span>
        <span class="text-sm"
              :class="
              cn('badge', {
                'badge-info': tci.status === 0,
                'badge-primary': tci.status === 1,
                'badge-success': tci.status === 2,
              })
            "
        >
          {{ getStatus(tci.status) }}
        </span>
      </div>

      <FileInput @change="handleFileUpload" capture="environment" accept="image/*" :button-name="getButtonName" />
    </div>

    <div>
      <tci-image
        :tci-picture="tci.tciPicture"
        :is-ai="scoreType === 'ai'"
        @update:scores="scoreType === 'expert' ? setFieldValue('expertScores', $event) : null"
        @update:coordinates="scoreType === 'expert' ? setFieldValue('coordinates', $event) : null"
      />

      <div class="flex items-center justify-between mt-4 h-[31px]">
        <div class="flex gap-x-2">
          <button
            class="btn py-[5px] px-2 text-xs"
            :class="{
              'btn-primary': scoreType === 'ai',
              'btn-secondary': scoreType === 'expert'
            }"
            @click="checkAi()"
          >
            {{ $t('tci.detail.btn.ai') }}
          </button>
          <button
            class="btn py-[5px] px-2 text-xs"
            :class="{
              'btn-primary': scoreType === 'expert',
              'btn-secondary': scoreType === 'ai'
            }"
            @click="scoreType='expert'"
          >
            {{ $t('tci.detail.btn.direct') }}
          </button>
          <button class="btn py-[5px] px-2 text-xs btn-sceondary" @click="openCropper=true" v-if="scoreType=='expert'">CROP</button>
        </div>

        <button
          class="btn bg-white flex items-center gap-1.5 py-[5px] px-2 text-black-08 border-none hover:bg-white shadow-none text-xs leading-normal"
          v-if="scoreType!='ai'"
        >
          {{ $t('tci.detail.btn.reset') }} <ResetIcon />
        </button>
      </div>

      <div class="flex flex-col gap-2 py-[5.5px]">
        <div class="flex items-center justify-between">
          <div class="flex gap-2 items-center">
          <span class="font-semibold text-sm leading-normal text-black-11"
          >{{ $t('tci.detail.tongueHealthScore') }}
          </span>
            <span
              :class="
              cn('badge', {
                'badge-success': tciState === TCIResult.GOOD,
                'badge-warning': tciState === TCIResult.CAUTION,
                'badge-danger': tciState === TCIResult.WARNING
              })
            "
            >{{ getState }}</span
            >
          </div>
          <div class="flex gap-1 items-center">
            <div
              :class="
              cn(
                'py-2 px-3 font-semibold text-sm leading-normal badge badge-secondary rounded-none',
                {
                  'badge-success': tciState === TCIResult.GOOD,
                  'badge-warning': tciState === TCIResult.CAUTION,
                  'badge-danger': tciState === TCIResult.WARNING
                }
              )
            "
            >
              {{ calculateTciScore != -1 ? calculateTciScore : '-' }}
            </div>
            <span class="font-medium text-sm leading-normal text-black-11">{{
                $t('tci.detail.score')
              }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="flex flex-col gap-2">
      <div class="flex gap-4">
        <TextField
          :label="$t('tci.detail.shootingAt')"
          class="flex gap-2 flex-1 items-center"
          :disabled="true"
          label-styles="m-0 text-xs"
          input-styles="bg-black-02 disabled:bg-black-02 text-xs"
          v-model="shootingAt"
        />
        <TextField
          :label="$t('tci.detail.updatedAt')"
          class="flex gap-2 flex-1 items-center"
          :disabled="true"
          label-styles="m-0 text-xs"
          input-styles="bg-black-02 disabled:bg-black-02 text-xs"
          v-model="analysisAt"
        />
      </div>
      <div class="flex gap-4">
        <Select
          :label="$t('tci.detail.shootingExpert')"
          :options="expertOptions"
          v-model="tci.shootingExpertId"
          class="flex gap-2 flex-1 items-center"
          label-styles="m-0 text-xs"
          input-styles="bg-black-02 text-xs"
          name="shootingExpertId"
          :key="updated"
        />
        <Select
          :disabled="scoreType=='ai'"
          :label="$t('tci.detail.analysisExpert')"
          :options="expertOptions"
          v-model="tci.analysisExpertId"
          class="flex gap-2 flex-1 items-center"
          label-styles="m-0 text-xs"
          input-styles="bg-black-02 text-xs"
          name="analysisExpertId"
          :key="updated"
        />
      </div>
    </div>

    <div class="flex flex-col gap-2">
      <span class="text-black-11 font-semibold text-sm leading-normal">{{
          $t('tci.detail.digitalTci')
        }}</span>
      <TextField
        class="flex-1"
        :is-text-area="true"
        :placeholder="$t('tci.detail.digitalTciPlaceholder')"
        label-styles="text-xs"
        input-styles="bg-black-02 h-full text-xs"
        name="comment"
        v-model="tci.comment"
        :rows="6"
      />
    </div>
    <div class="flex items-center justify-end">
      <button class="btn btn-primary text-xs" @click="saveTci">{{ $t('tci.detail.btn.complete') }}</button>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.twitter-cropper {
  max-width: 340px;
  max-height: 464px;
}
</style>
