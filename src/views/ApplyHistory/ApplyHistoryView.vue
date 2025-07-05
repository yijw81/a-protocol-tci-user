<script setup lang="ts">
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import MobileLayout from '@/layouts/MobileLayout.vue'
import { computed, onMounted, ref, toRefs, watch } from 'vue'
import { useTci } from '@/stores/Tci/useTci'
import PatientRadio from '@/components/Radio/PatientRadio.vue'
import { useRouter } from 'vue-router'
import { cn } from '@/lib/utils'
import { ROUTERS } from '@/router/paths'

const { getMYAllTciClinics, updateTciClinicStatus } = useTci()
const { tciClinics } = toRefs(useTci())

const startDate = ref<string | null>(null)
const endDate = ref<string | null>(null)

const router = useRouter()

watch(startDate, async (newStartDate) => {
  if (endDate.value != null && newStartDate != null) {
    const sDate = new Date(newStartDate)
    const eDate = new Date(endDate.value)

    if ((eDate.getTime() - sDate.getTime()) > 0) {
      await getList(sDate, eDate)
    }
  }
})

watch(endDate, async (newEndDate) => {
  if (startDate.value != null && newEndDate != null) {
    const eDate = new Date(newEndDate)
    const sDate = new Date(startDate.value)

    if ((eDate.getTime() - sDate.getTime()) > 0) {
      await getList(sDate, eDate)
    }
  }
})

dayjs.extend(utc)

onMounted(async () => {
  const startAt = dayjs().subtract(1, 'month')
  const now = dayjs()

  startDate.value = startAt.format('YYYY-MM-DD')
  endDate.value = now.format('YYYY-MM-DD')

  await getList(startAt.toDate(), now.toDate())
})

async function getList(startAt: Date | string, endAt: Date | string) {
  const s = typeof startAt === 'string' ? startAt : formatDate(startAt)
  const e = typeof endAt === 'string' ? endAt : formatDate(endAt)
  await getMYAllTciClinics(s, e)
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0]
}

function setDate(type: number) {
  const now = new Date()
  const date = new Date()

  switch (type) {
    case 1:
      date.setMonth(date.getMonth() - 1)
      startDate.value = formatDate(date)
      endDate.value = dayjs().format('YYYY-MM-DD')
      break
    case 2:
      date.setMonth(date.getMonth() - 3)
      startDate.value = formatDate(date)
      endDate.value = dayjs().format('YYYY-MM-DD')
      break
    case 3:
      date.setMonth(date.getMonth() - 6)
      startDate.value = formatDate(date)
      endDate.value = dayjs().format('YYYY-MM-DD')
      break
    case 4:
      startDate.value = ''
      endDate.value = ''
      break
  }
}

function moveToDetail(clinic) {
  if (clinic.status != 0) {
    router.push(`/clinics/${clinic.id}`)
  }
}

watch(tciClinics, (newVal) => {
  console.log(newVal)
})

function getStringFromState(state) {
  switch (state) {
    case -1:
      return '취소'
    case 0:
      return '대기'
    case 1:
      return '접수'
    case 2:
      return '완료'
  }
}
</script>

<template>
  <MobileLayout :title="$t('common.title')">
    <div class="text-sm">
      <section class="p-2 border-[#EDEDED] border-b">
        <div class="grid grid-cols-4 gap-x-3">
          <div class="col-span-1">
            <button @click="setDate(1)" class="py-2 border-[#EDEDED] border bg-white rounded-md w-full">
              1개월
            </button>
          </div>
          <div class="col-span-1">
            <button @click="setDate(2)" class="py-2 border-[#EDEDED] border bg-white rounded-md w-full">
              3개월
            </button>
          </div>
          <div class="col-span-1">
            <button @click="setDate(3)" class="py-2 border-[#EDEDED] border bg-white rounded-md w-full">
              6개월
            </button>
          </div>
          <div class="col-span-1">
            <button @click="setDate(4)" class="py-2 border-[#EDEDED] border bg-white rounded-md w-full">
              직접입력
            </button>
          </div>
        </div>

        <div class="p-4 flex gap-x-4 justify-center items-center">
          <input type="date" v-model="startDate" class="border border-[#EDEDED] py-2 px-4 rounded-md flex-1" />
          <span>-</span>
          <input type="date" v-model="endDate" class="border border-[#EDEDED] py-2 px-4 rounded-md flex-1" />
        </div>
      </section>

      <section class="p-4 border-[#EDEDED] border-b">
        <div class="mt-4 grid grid-rows-1 gap-y-3">
          <div class="p-4 border rounded-sm border-[#EDEDED]" v-for="clinic in tciClinics" :key="clinic.id">
            <div class="flex items-center gap-2">
              <span class="text-black-11 font-semibold text-sm leading-normal">{{
                  clinic?.institution?.name
                }}</span>
              <span
                :class="
                  cn('badge text-[0.625rem] font-semibold leading-normal', {
                    'badge-warning': clinic.status === 0,
                    'badge-success': clinic.status === 1,
                    'badge-primary': clinic.status === 2
                  })
                "
              >{{ getStringFromState(clinic.status) }}</span>
            </div>

            <div class="flex items-center gap-4 mt-2">
              <span class="text-black-07 font-semibold text-xs leading-normal">
                {{ $t('applyHistory.billingDate') }}
              </span>
              <span class="text-black-10 text-xs leading-normal">
                {{ clinic.createdAt.toString().substring(0, 10) }}
              </span>
            </div>

            <RouterLink :to="ROUTERS.APPLY_DETAIL.replace(':id', clinic.id.toString())">
              <button class="btn btn-primary w-full mt-4">{{ $t('applyHistory.inDetail') }}</button>
            </RouterLink>
          </div>
        </div>
      </section>
    </div>
  </MobileLayout>
</template>
