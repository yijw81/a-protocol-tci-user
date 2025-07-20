<script setup lang="ts">
import MobileLayout from '@/layouts/MobileLayout.vue'
import { AppliedDocumentState, type InsuranceInfo } from '@/types/insurance'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { cn } from '@/utils'
import Divider from '@/components/Divider/Divider.vue'
import { computed, onMounted, ref, toRefs, watch } from 'vue'
import { useAuth } from '@/stores/Auth'
import { useTci } from '@/stores/Tci/useTci'

const { fetchUser } = useAuth()
const { user } = toRefs(useAuth())
const { selectedTciClinic } = toRefs(useTci())
const { getSelectedTciClinic } = useTci()

const { t } = useI18n()
const router = useRouter()

onMounted(async () => {
  await fetchUser()
  await getSelectedTciClinic(route.params.id)
})

function getStringFromState(state: any) {
  switch (state) {
    case -1:
      return t('tciDetail.state.canceled')
    case 0:
      return t('tciDetail.state.requested')
    case 1:
      return t('tciDetail.state.completed')
    case 2:
      return t('tciDetail.state.downloadable')
  }
}

const route = useRoute()
const cnt = ref(0)
watch(selectedTciClinic, (newVal) => {
  if (newVal) {
    cnt.value++
  }
})

const getGender = computed(() => {
  if (selectedTciClinic.value) {
    const gender = selectedTciClinic.value?.patientInstitution?.gender
    if (gender === 0) {
      return '남'
    } else if (gender === 1) {
      return '여'
    }
  }

  return ''
})

function getAnalysisExpertName (tci){
  return tci?.analysisExpert?.name
}

function getStatus (tci: any) {
  if (tci == null || tci.status == 0) {
    return -1
  } else {
    const score = getScore(tci)
    console.log("tci score:", tci.id, score)
    if (score == -1) {
      return -1
    } else if (score < 30) {
      return 0
    } else if (score < 60) {
      return 1
    } else {
      return 2
    }
  }
}

function getBadgeColor (tci: any) {
  const status = getStatus(tci)
  if (status == -1) {
    return ''
  } else if (status == 0) {
    return 'badge-success'
  } else if (status == 1) {
    return 'badge-warning'
  } else {
    return 'badge-error'
  }
}

function getStatusText (tci: any) {
  const status = getStatus(tci)
  if (status == -1) {
    return t('tciDetail.status.ready')
  } else if (status == 0) {
    return t('tciDetail.status.normal')
  } else if (status == 1) {
    return t('tciDetail.status.warning')
  }

  return t('tciDetail.status.danger')
}

function getScore (tci: any) {
  if (tci.tciPicture == null) {
    return -1
  }

  return calculateTciScore(tci)
}

function calculateTciScore (tci: any) {
  let scores: any[] = []
  if (tci.displayType == 0) {
    if (tci.tciPicture?.score?.scores) {
      scores = [...tci.tciPicture.score.scores]
    }
  } else if (tci.displayType == 1) {
    if (tci.tciPicture?.aiResult?.scores) {
      scores = [...tci.tciPicture.aiResult.scores]
    }
  }

  return Math.round((scores.reduce((a, b) => a + b, 0) / 18) * 100);
}

function moveToDetail (tci: any) {
  if (tci.tciPicture == null) {
    return
  }

  const url = `/tcis/${selectedTciClinic.value?.id}/detail/${tci.id}`
  router.push(url)
}
</script>

<template>
  <MobileLayout :title="$t('common.title')">
    <div class="pb-[70px]">
      <div class="max-w-md mx-auto p-6 space-y-6 min-h-screen">
        <!-- 날짜/시간 + 예약중 버튼 -->
        <div class="flex items-center justify-between">
          <span class="font-semibold text-lg leading-normal text-black-11">
            {{ selectedTciClinic?.claimAt?.toString()?.substring(0, 10) }}
          </span>
          <span :class="
            cn('badge text-[0.625rem] font-semibold leading-normal', {
              'badge-warning': selectedTciClinic?.status === 0,
              'badge-success': selectedTciClinic?.status === 1,
              'badge-primary': selectedTciClinic?.status === 2
            })
          "
          >
            {{ getStringFromState(selectedTciClinic?.status) }}
        </span>
        </div>
        <Divider class="my-6 h-2 bg-black-02" />

        <!-- 기본 정보 -->
        <div class="space-y-2">
          <div class="text-base font-[500]">고객 정보</div>
          <div class="border border-[#EDEDED] rounded-md p-4 space-y-2">
            <div class="flex justify-between">
              <span class="text-black-07">치과</span>
              <span>{{ selectedTciClinic?.institution?.name }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-400">이름</span>
              <span>{{ selectedTciClinic?.patientInstitution?.name }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-black-07">생년월일</span>
              <span>{{ selectedTciClinic?.patientInstitution?.birth }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-black-07">성별</span>
              <span>{{ getGender }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-black-07">휴대전화 번호</span>
              <span>{{ selectedTciClinic?.patientInstitution?.phoneNumber }}</span>
            </div>
          </div>
        </div>

        <!-- 분석 결과 -->
        <div class="space-y-2">
          <div class="text-base font-[500]">헬스데이터 큐레이션</div>

          <!-- 세척 전 -->
          <div class="border border-[#EDEDED] rounded-md p-4 space-y-4" :key="cnt">
            <div class="flex items-center justify-between">
              <span class="font-semibold">1차</span>
              <span class="badge text-[0.625rem] font-semibold leading-normal"
                    :class="getBadgeColor(selectedTciClinic?.beforeTci)"
              >{{ getStatusText(selectedTciClinic?.beforeTci) }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-black-07 text-sm">치과전문가</span>
              <span class="text-sm">{{ getAnalysisExpertName(selectedTciClinic?.beforeTci) }}</span>
            </div>
            <button
              class="btn w-full mt-4"
              :class="cn({
              'btn-primary': selectedTciClinic?.beforeTci?.tciPicture != null,
              'btn-outline': selectedTciClinic?.beforeTci?.tciPicture == null
              })"
              @click="moveToDetail(selectedTciClinic?.beforeTci)"
            >AI 구강검진 상세보기</button>
          </div>

          <!-- 세척 후 -->
          <div class="border border-[#EDEDED] rounded-md p-4 space-y-4" :key="cnt">
            <div class="flex items-center justify-between">
              <span class="font-semibold">2차</span>
              <span class="badge text-[0.625rem] font-semibold leading-normal"
                    :class="getBadgeColor(selectedTciClinic?.afterTci)"
              >{{ getStatusText(selectedTciClinic?.afterTci) }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-black-07 text-sm">치과전문가</span>
              <span class="text-sm">{{ getAnalysisExpertName(selectedTciClinic?.afterTci) }}</span>
            </div>
            <button
              class="btn w-full mt-4"
              :class="cn({
              'btn-primary': selectedTciClinic?.afterTci?.tciPicture != null,
              'btn-outline': selectedTciClinic?.afterTci?.tciPicture == null
              })"
              @click="moveToDetail(selectedTciClinic?.afterTci)"
            >AI 구강검진 상세보기</button>
          </div>
        </div>
      </div>

    </div>

  </MobileLayout>
</template>
