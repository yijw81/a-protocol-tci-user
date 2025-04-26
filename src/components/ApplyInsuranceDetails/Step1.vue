<script setup lang="ts">
import Divider from '@/components/Divider/Divider.vue'
import Select from '@/components/Select/Select.vue'
import Steps from './Steps.vue'
import { computed, defineEmits, nextTick, onMounted, ref, toRefs, watch } from 'vue'
import GarbageIcon from '@/components/Icons/GarbageIcon.vue'
import { toMoneyFormat } from '@/utils/money'
import { useInsuranceDocumentStore } from '@/stores/Insurance/useInsuranceDocument'
import PhotoIcon from '@/components/Icons/PhotoIcon.vue'
const { fetchInsuranceDocumentList } = useInsuranceDocumentStore()
const { insuranceDocumentList } = toRefs(useInsuranceDocumentStore())

const documentOptions = ref<{label: string, value: number}[]>([])
watch(insuranceDocumentList, (list) => {
  setOptions(list);
})
function setOptions(list, isInit = false) {
  documentOptions.value = insuranceDocumentList.value?.map((document: any) => ({
    label: document.name,
    value: document.id,
  }))

  if (isInit) {
    listRequestDocuments.value = props.insuranceClaim.docs.map((doc) => doc.id) || []
  }
}

const props = defineProps(['insuranceClaim'])
onMounted(async () => {
  const list = await fetchInsuranceDocumentList(props.insuranceClaim.institutionId)
  setOptions(list, true)
})

const emit = defineEmits(['next', 'back'])

function handleClickNext() {
  emit('next', {docs: listRequestDocuments.value.map((id) => ({id, name: getDocumentFromValue(id), amount: getDocumentAmountFromValue(id)}))})
}

function handleClickBack() {
  emit('back')
}

const listRequestDocuments = ref<number[]>([])

const selectedDocumentType = ref<null|number>(null)

function handleAddDocument() {
  if (selectedDocumentType.value) {
    let fileType = selectedDocumentType.value;
    if (listRequestDocuments.value.includes(fileType)) {
      return
    }
    listRequestDocuments.value.push(fileType)
    selectedDocumentType.value = null
  }
}

function handleDeleteDocument(index: number) {
  listRequestDocuments.value.splice(index, 1)
}

function getDocumentFromValue(value: number) {
  return insuranceDocumentList.value.find((document) => document.id == value)?.name || ''
}

function getDocumentAmountFromValue(value: number): number {
  return insuranceDocumentList.value.find((document) => document.id == value)?.price || 0
}

function showPopup() {
  // alert('팝업')
}

const names = ['국문진단서(상병명 있음)',
'영문진단서(상병명 없음)',
'통원확인서',
'병무용진단서',
'후유장애진단서',
'입퇴원확인서',
'진료확인서(상병병 있음)',
'진료확인서(상병명 없음)',
'수술확인서',
'의사소견서',
'상해진단서(3주미만)',
'상해진단서(3주이상)',
'향후진료비추정서(1천만원 미만)',
'향후진료비추정서(1천만원 이상)',
'진료차트(기록)사본',
'진료차트(기록)사본',
'진료비계산서(영수증)',
'진료비세부내역서',
'치료 전 치아 X-ray 사진',
'치료 후 치아 X-ray 사진',
'진료기록(영상)-필름',
'CT 등 진료기록 영상(CD/USB)',
'CT 등 진료기록 영상(E-mail발송)',
'CT 등 진료기록 영상(DVD)',
'제증명서류 사본',
'치과치료확인서(당사양식)']
const isDocList = computed(() => {
  let list: any[] = []
  const insuranceId = parseInt(props.insuranceClaim.insuranceId)
  if ([1,2].includes(insuranceId)) {
    list = [16, 18, 19, 25]
  } else if ([3].includes(insuranceId)) {
    list = [16, 17, 18, 19, 25]
  } else if ([4].includes(insuranceId)) {
    list = [14, 16, 17, 18, 19, 25]
  } else if ([5].includes(insuranceId)) {
    list = [1, 8, 16, 25]
  } else if (insuranceId == 6) {
    list = [6, 14, 16, 17, 18, 19, 25]
  } else if (insuranceId == 7) {
    list = [14, 16, 17, 25]
  }

  let name = ''
  for (let i = 0; i < list.length; i++) {
    if (i != 0) {
      name += ', '
    }
    name += names[list[i]]
  }

  return name
})
</script>

<template>
  <div class="px-6 flex flex-col justify-between min-h-[calc(100vh-55px)]">
    <div>
      <Steps :numberOfSteps="6" :currentStep="2" :currentStepTitle="$t('step2.guide')" />

      <!--
      <button class="btn btn-outline text-xs mt-6" @click="showPopup">
        <PhotoIcon />
        {{ $t('step0.guideForSelectedInsuranceCompany') }}
      </button>
      -->

      <p class="mt-2 text-xs">
        ※ 보험사에서 치료내용에 따라 다음 항목의 서류를 요구 할 수 있습니다.
      </p>
      <p class="mt-1 text-xs">
        {{ isDocList }}
      </p>

      <Divider class="my-6 h-2 bg-black-02" />
      <div class="flex items-end gap-4" @key="documentOptions">
        <Select
          :label="$t('step2.requestDocument')"
          :placeholder="$t('step2.requestDocumentPlaceholder')"
          :options="documentOptions"
          v-model="selectedDocumentType"
        />
        <button class="btn btn-primary" @click="handleAddDocument">{{ $t('common.add') }}</button>
      </div>
      <Divider class="border-green-1 my-6" />
      <div class="flex flex-col gap-4" v-if="listRequestDocuments.length">
        <span class="text-black-11 text-sm leading-normal">{{
            $t('insuranceDocument.optionsDocument')
          }}</span>
        <div
          class="border border-black-04 py-3 px-4 rounded-[8px] flex items-center justify-between"
          v-for="(document, index) in listRequestDocuments"
          :key="index"
        >
          <div class="flex gap-4 items-center">
            <span class="text-black-11 text-sm leading-normal">{{
                getDocumentFromValue(document)
              }}</span>
            <span class="text-black-07 text-sm leading-normal">{{
                $t('common.won', { amount: toMoneyFormat(getDocumentAmountFromValue(document)) })
              }}</span>
          </div>
          <button class="btn btn-secondary text-xs" @click="() => handleDeleteDocument(index)">
            <GarbageIcon />{{ $t('common.delete') }}
          </button>
        </div>
      </div>
    </div>
    <div class="flex items-center w-full gap-4 my-6">
      <button class="btn btn-outline flex-1" type="button" @click="handleClickBack">
        {{ $t('common.before') }}
      </button>
      <button class="btn btn-primary flex-1" type="button" @click="handleClickNext">
        {{ $t('common.next2') }}
      </button>
    </div>
  </div>
</template>
