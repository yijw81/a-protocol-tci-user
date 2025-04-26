<script setup lang="ts">
import MobileLayout from '@/layouts/MobileLayout.vue'
import type { GeneralInsuranceInfo } from '@/types/insurance'
import { AppliedDocumentState } from '@/types/insurance'
import { useI18n } from 'vue-i18n'
import { cn } from '@/utils'
import { ROUTERS } from '@/router/paths'
import { useInsuranceClaimStore } from '@/stores/Insurance/useInsuranceClaimStore'
import { onMounted, toRefs } from 'vue'
const { fetchInsuranceClaimList } = useInsuranceClaimStore()
const { insuranceClaims } = toRefs(useInsuranceClaimStore())

onMounted(() => {
  fetchInsuranceClaimList()
})

const { t } = useI18n()

function getStringFromState(state: number) {
  switch (state) {
    case -1:
      return t('insuranceDocument.state.canceled')
    case 0:
      return t('insuranceDocument.state.requested')
    case 1:
      return t('insuranceDocument.state.completed')
    case 2:
      return t('insuranceDocument.state.downloadable')
  }
}
</script>

<template>
  <MobileLayout :title="$t('applyHistory.issuesDocument')">
    <div class="px-6 pb-6">
      <h3 class="text-black-11 font-semibold text-base leading-normal">
        {{ $t('applyHistory.checkApplicationDetails') }}
      </h3>
      <div class="flex flex-col gap-4 mt-6">
        <div
          class="py-3 px-4 rounded-[8px] border border-black-04"
          v-for="claim in insuranceClaims"
          :key="claim.id"
        >
          <div class="flex items-center gap-2">
            <span class="text-black-11 font-semibold text-sm leading-normal">{{
              claim.institution.name
            }}</span>
            <span
              :class="
                cn('badge text-[0.625rem] font-semibold leading-normal', {
                  'badge-warning': claim.status === 0,
                  'badge-success': claim.status === 1,
                  'badge-primary': claim.status === 2
                })
              "
              >{{ getStringFromState(claim.status) }}</span
            >
          </div>

          <div class="flex items-center gap-4 mt-2">
            <span class="text-black-07 font-semibold text-xs leading-normal">{{
              $t('applyHistory.billingDate')
            }}</span>
            <span class="text-black-10 text-xs leading-normal">{{ claim.createdAt }}</span>
          </div>
          <RouterLink :to="ROUTERS.APPLY_DETAIL.replace(':id', claim.id.toString())">
            <button class="btn btn-primary w-full mt-4">{{ $t('applyHistory.inDetail') }}</button>
          </RouterLink>
        </div>

        <div v-if="insuranceClaims.length == 0">
          <p>신청내역이 없습니다.</p>
          <RouterLink :to="ROUTERS.APPLY_TCI">
            <button class="btn btn-primary w-full mt-4">치아보험 서류신청하기</button>
          </RouterLink>
        </div>
      </div>
    </div>
  </MobileLayout>
</template>
