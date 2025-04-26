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

const emit = defineEmits(['next'])
function handleClickNext() {
  const vals = {
    institution: selectedInstitution.value,
    institutionId: selectedInstitution.value?.id,
  }
  emit('next', vals)
}

const router = useRouter()

function handleBackToHome() {
  router.replace(ROUTERS.HOME)
}

const showEmptyList = ref(false)
const institutionList = ref<any[]>([])
watch(() => searchInput.value, async (value) => {
  if (value.length > 0) {
    institutionList.value = await fetchInstitutionList(value)
  }
})

watch(() => institutionList.value, (value) => {
  showEmptyList.value = value.length === 0
})

const selectedInstitution = ref<null | number>(null)
function selectRecent(institution: any) {
  selectedInstitution.value = institution
  handleClickNext()
}
</script>

<template>
  <div class="flex flex-col px-6 justify-between min-h-[calc(100vh-55px)]">
    <div>
      <template v-if="recentClaimList.length > 0">
        <h3 class="text-black-11 font-semibold text-sm leading-normal">
          {{ $t('step0.recentlyApplyDental') }}
        </h3>
        <div class="mt-4">
          <ClinicInfo
            :id="recentClaimList[0].institution?.id"
            :clinicName="recentClaimList[0].institution?.name"
            :doctorName="recentClaimList[0].institution?.representativeName"
            :address="recentClaimList[0].institution?.address"
            :selectedId="selectedInstitution?.id"
            @click="selectRecent(recentClaimList[0].institution)"
          />
        </div>
      </template>
      <TextField
        :placeholder="$t('step0.searchClinicPlaceholder')"
        class="mt-6"
        v-model="searchInput"
      >
        <template v-slot:icon>
          <SearchIcon />
        </template>
      </TextField>
      <div class="mt-6 flex flex-col gap-4" :key="selectedInstitution">
        <ClinicInfo
          v-for="institution in institutionList"
          :key="institution.id"
          :id="institution.id"
          :clinicName="institution.name"
          :doctorName="institution.representativeName"
          :address="institution.address"
          :selectedId="selectedInstitution?.id"
          @click="selectedInstitution = institution"
        />

        <div v-if="showEmptyList" class="text-center">
          <p>일치하는 검색 결과가 없습니다.</p>
          <p>다시 확인해주세요.</p>
        </div>
      </div>
    </div>

    <div class="flex items-center w-full gap-4 pb-[22px]">
      <button class="btn btn-outline flex-1" type="button" @click="handleBackToHome">
        <HomeIcon />{{ $t('common.backToHome') }}
      </button>
      <button class="btn btn-primary flex-1" type="button" @click="handleClickNext">
        {{ $t('common.next2') }}
      </button>
    </div>
  </div>
</template>
