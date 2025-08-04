<script setup lang="ts">
import HomeIcon from '@/components/Icons/HomeIcon.vue'
import SearchIcon from '@/components/Icons/SearchIcon.vue'
import { defineEmits, onMounted, ref, toRefs, watch } from 'vue'

import { ROUTERS } from '@/router/paths'
import { useRoute, useRouter } from 'vue-router'
import ClinicInfo from '@/components/ApplyInsuranceDetails/ClinicInfo.vue'
import TextField from '../TextField/TextField.vue'
import { useInstitution } from '@/stores/Institution/useInstitution'
import { useAuth } from '@/stores/Auth'
import { useTci } from '@/stores/Tci/useTci'
import type { TciClinicInterface } from '@/types/TciClinicInterface'
import type { InstitutionInterface } from '@/types/InstitutionInterface'
import Divider from '@/components/Divider/Divider.vue'
import Steps from '@/components/ApplyInsuranceDetails/Steps.vue'

const { getMYAllTciClinics } = useTci()
const { tciClinics } = toRefs(useTci())
const { fetchUser } = useAuth()
const { user } = toRefs(useAuth())
const { fetchInstitutionList, getInstitutionById } = useInstitution()
const searchInput = ref('')

const route = useRoute()

const recentClaim = ref<TciClinicInterface|null>(null)
onMounted(async () => {
  if (route.query.institutionId) {
    await getInstitutionById(route.query.institutionId)
  }

  if (user.value != null) {
    const now = new Date()
    const before = new Date()
    before.setDate(now.getDate() - 7)

    await getMYAllTciClinics(before, now)
  } else {
    await fetchUser()
  }
})

watch(user, async (newVal) => {
  if (newVal != null) {
    const now = new Date()
    const before = new Date()
    before.setDate(now.getDate() - 7)

    await getMYAllTciClinics(before, now)
  }
})

watch(tciClinics, (newVal) => {
  if (newVal.length > 0) {
    recentClaim.value = newVal[0]
  }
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
const { institutionList } = toRefs(useInstitution())
watch(() => searchInput.value, async (value) => {
  if (value.length > 0) {
    await fetchInstitutionList(value)
  }
})

watch(() => institutionList.value, (value) => {
  showEmptyList.value = value.length === 0
})

const selectedInstitution = ref<null | InstitutionInterface>(null)
function selectRecent(institution: any) {
  selectedInstitution.value = institution
  handleClickNext()
}
</script>

<template>
  <div class="flex flex-col px-6 justify-between min-h-[calc(100vh-55px)]">
    <div>
      <Steps :numberOfSteps="3" :currentStep="1" currentStepTitle="기관(전문가) 검색" />
      <Divider class="my-6 h-2 bg-black-02" />

      <template v-if="recentClaim">
        <h3 class="text-black-11 font-semibold text-sm leading-normal">
          {{ $t('step0.recentlyApplyDental') }}
        </h3>
        <div class="mt-4">
          <ClinicInfo
            :id="recentClaim.institution?.id"
            :clinicName="recentClaim.institution?.name"
            :doctorName="recentClaim.institution?.representativeName"
            :address="recentClaim.institution?.address"
            :phoneNumber="recentClaim.institution?.phoneNumber"
            :selectedId="selectedInstitution?.id"
            @click="selectRecent(recentClaim.institution)"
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
          :phoneNumber="institution.phoneNumber"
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
      <button class="btn btn-primary flex-1" type="button" @click="handleClickNext"
              :disabled="selectedInstitution==null"
      >
        {{ $t('common.next2') }}
      </button>
    </div>
  </div>
</template>
