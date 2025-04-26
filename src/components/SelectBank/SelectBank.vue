<script setup lang="ts">
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from '@/components/ui/drawer'
import ArrowDownIcon from '@/components/Icons/ArrowDownIcon.vue'
import { cn } from '@/utils'
import { useField } from 'vee-validate'
import { useId, toRefs } from 'vue'

interface Props {
  placeholder?: string
  name?: string
  modelValue?: any
}

const props = defineProps<Props>()

const { name } = toRefs(props)
const id = useId()
const { value, errorMessage, handleChange } = useField<string>(
  name.value ? name.value : (id as string),
  undefined,
  {
    syncVModel: true
  }
)

function getBankFromValue(value: string) {
  return banks.find((bank) => bank.value === value)?.name
}

function handleSelectBank(value: string) {
  handleChange(value, true)
}

const banks = [
  { name: '카카오뱅크', image: '/images/banks/kakao-bank.png', value: 'kakao-bank' },
  { name: 'NH농협', image: '/images/banks/nh-nonghyup.png', value: 'nh-nonghyup' },
  { name: 'KB국민', image: '/images/banks/kb-kookmin.png', value: 'kb-kookmin' },
  { name: '토스뱅크', image: '/images/banks/toss-bank.png', value: 'toss-bank' },
  { name: '신한', image: '/images/banks/shinhan.png', value: 'shinhan' },
  { name: '우리', image: '/images/banks/we.png', value: 'we' },
  { name: 'IBK기업', image: '/images/banks/ibk-enterprise.png', value: 'ibk-enterprise' },
  { name: '하나', image: '/images/banks/one.png', value: 'one' },
  { name: '새마을', image: '/images/banks/new-village.png', value: 'new-village' },
  { name: '부산', image: '/images/banks/busan.png', value: 'busan' },
  { name: 'iM뱅크(대구)', image: '/images/banks/im-bank.png', value: 'im-bank' },
  { name: '케이뱅크', image: '/images/banks/k-bank.png', value: 'k-bank' },
  { name: '신협', image: '/images/banks/shinhyup.png', value: 'shinhyup' },
  { name: '우체국', image: '/images/banks/post-office.png', value: 'post-office' },
  { name: 'SC제일', image: '/images/banks/sc-first.png', value: 'sc-first' },
  { name: '경남', image: '/images/banks/busan.png', value: 'kyongnam' },
  { name: '광주', image: '/images/banks/jeonbuk.png', value: 'gwangju' },
  {
    name: '수협',
    image: '/images/banks/fishery-cooperative.png',
    value: 'fishery-cooperative'
  },
  { name: '전북', image: '/images/banks/jeonbuk.png', value: 'jeonbuk' },
  { name: 'SBI저축', image: '/images/banks/sbi-savings.png', value: 'sbi-savings' },
  { name: '제주', image: '/images/banks/shinhan.png', value: 'jeju' },
  { name: '씨티', image: '/images/banks/citi.png', value: 'citi' },
  { name: 'KDB산업', image: '/images/banks/kdb-industry.png', value: 'kdb-industry' },
  {
    name: '산림조합',
    image: '/images/banks/forestry-cooperative.png',
    value: 'forestry-cooperative'
  }
]
</script>

<template>
  <div class="w-full flex-1">
    <Drawer class="w-full">
      <DrawerTrigger class="w-full">
        <div
          :class="
            cn(
              'flex justify-between items-center py-2.5 px-3 w-full text-green-03 border border-transparent bg-black-02 text-sm leading-normal',
              {
                'text-black-11': value
              }
            )
          "
        >
          <span v-if="value && value.length">{{ getBankFromValue(value) }}</span>
          <span v-else>{{ props.placeholder }}</span>
          <ArrowDownIcon />
        </div>
      </DrawerTrigger>
      <DrawerContent class="mx-auto w-full sm:w-[375px] bg-white">
        <p class="mx-auto text-black-11 text-center font-bold text-lg leading-normal">
          {{ $t('step1.selectBank') }}
        </p>
        <div class="px-4 pt-6 grid grid-cols-4 gap-2 h-[50vh] overflow-y-auto">
          <DrawerClose
            v-for="bank in banks"
            :key="bank.value"
            @click="handleSelectBank(bank.value)"
          >
            <div class="py-4 flex flex-col gap-2 items-center bg-black-02">
              <img :src="bank.image" class="size-5" />
              <span class="font-bold text-black-11 text-xs leading-normal">{{ bank.name }}</span>
            </div>
          </DrawerClose>
        </div>
      </DrawerContent>
    </Drawer>
    <p v-if="errorMessage" class="text-xs leading-normal text-text-05 mt-1">{{ errorMessage }}</p>
  </div>
</template>
