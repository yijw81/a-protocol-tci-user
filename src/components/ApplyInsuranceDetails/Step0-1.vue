<script setup lang="ts">
import Checkbox from '@/components/Checkboxes/Checkbox.vue'
import HomeIcon from '@/components/Icons/HomeIcon.vue'
import PhotoIcon from '@/components/Icons/PhotoIcon.vue'
import SearchIcon from '@/components/Icons/SearchIcon.vue'
import Select from '@/components/Select/Select.vue'
import { defineEmits, onMounted, ref, toRefs, watch } from 'vue'

import { ROUTERS } from '@/router/paths'
import { useRouter } from 'vue-router'
import ClinicInfo from '@/components/ApplyInsuranceDetails/ClinicInfo.vue'
import TextField from '../TextField/TextField.vue'
import { useInsurance } from '@/stores/Insurance/useInsurance'
import { useInsuranceClaimStore } from '@/stores/Insurance/useInsuranceClaimStore'
import { useInstitution } from '@/stores/Institution/useInstitution'
import SelectInsurance from '@/components/SelectInsurance/SelectInsurance.vue'
import SelectBank from '@/components/SelectBank/SelectBank.vue'
import DatePicker from '@/components/DatePicker/DatePicker.vue'
import { useForm } from 'vee-validate'
import { insuranceFormValidationSchema, insuranceStep0FormValidationSchema } from '@/utils/validation'
import { useAuth } from '@/stores/Auth'
import Steps from '@/components/ApplyInsuranceDetails/Steps.vue'

// const { fetchUser } = useAuth()
const { user } = toRefs(useAuth())
const { fetchInsuranceList } = useInsurance()
const { fetchInsuranceClaimList } = useInsuranceClaimStore()
const { fetchInstitutionList } = useInstitution()
const searchInput = ref('')

const insuranceOptions = ref<any[]>([])
const recentClaimList = ref<any[]>([])
onMounted(async () => {
  const insurances = await fetchInsuranceList()
  insuranceOptions.value = insurances.map((insurance: any) => ({
    label: insurance.name,
    value: insurance.id
  }))

  const _recentClaimList = await fetchInsuranceClaimList()
  recentClaimList.value = _recentClaimList
})

const emit = defineEmits(['next', 'back'])
function handleClickNext() {
  const vals = {
    ...values,
  }
  emit('next', vals)
}

const step = ref(1)
const institutionList = ref<any[]>([])
watch(() => searchInput.value, async (value) => {
  if (value.length > 0) {
    institutionList.value = await fetchInstitutionList(value)
  }
})

const selectedInsuranceCompany = ref<null | number>(null)

const reasons = [
  { label: '질병', value: 0 },
  { label: '상해', value: 1 },
]
const { values, handleSubmit } = useForm({
  validationSchema: insuranceStep0FormValidationSchema,
  initialValues: {
    insurance: null,
    insuranceId: null,
    claimReason: null,
    occurrenceDate: '',
    occurrenceReason: '',
  }
})

const onSubmit = handleSubmit(() => {
  handleClickNext()
})

function handleClickBack() {
  emit('back')
}
</script>

<template>
  <div class="flex flex-col px-6 justify-between min-h-[calc(100vh-55px)]">
    <div>
      <Steps :numberOfSteps="6" :currentStep="1" :currentStepTitle="$t('step0.checkBeforeInsuranceClaim')" />

      <form class="flex flex-col gap-6">
        <SelectInsurance
          name="insuranceId"
          v-model="selectedInsuranceCompany"
          :placeholder="$t('selectInsurance.placeholder')"
        />
        <div>
          <Select
            name="claimReason"
            :label="$t('step1.reason')"
            :placeholder="$t('step1.reasonPlaceholder')"
            :options="reasons"
          />
          <p class="text-xs"> 질병 - 신체 내부요인으로 몸이 불편한 경우 </p>
          <p class="text-xs"> 상해 - 우발적인 외래사고로 다친 경우 </p>
        </div>
        <TextField
          name="claimReasonEtc"
          :placeholder="$t('step1.reasonPlaceholder')"
          v-if="values.claimReason == -1"
        />
        <DatePicker
          name="occurrenceDate"
          :label="$t('step1.accidentDate')"
          :placeholder="$t('step1.accidentDatePlaceholder')"
        />
        <TextField
          name="occurrenceReason"
          :label="$t('step1.cause')"
          :placeholder="$t('step1.causePlaceholder')"
        />
      </form>
    </div>

    <div class="flex items-center w-full gap-4 pb-[22px]">
      <button class="btn btn-outline flex-1" type="button" @click="handleClickBack">
        {{ $t('common.before') }}
      </button>
      <button
        class="btn btn-primary flex-1"
        type="button"
        @click="onSubmit"
      >
        {{ $t('common.next2') }}
      </button>
    </div>
  </div>
</template>
