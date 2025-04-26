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
  return insurances.find((bank) => bank.value === value)?.name
}

function handleSelectInsurance(value: string) {
  handleChange(value, true)
}

const insurances = [
  { name: '라이나생명', image: '/images/insurances/lina.png', value: '1' },
  { name: '삼성생명', image: '/images/insurances/samsung-life.png', value: '2' },
  { name: '삼성화재', image: '/images/insurances/samsung-fire.png', value: '3' },
  { name: 'KB손해보험', image: '/images/insurances/kb.png', value: '4' },
  { name: '현대해상', image: '/images/insurances/hd.png', value: '5' },
  { name: 'DB손해보험', image: '/images/insurances/db.png', value: '6' },
  { name: '신한생명', image: '/images/insurances/shinhan.png', value: '7' },
  { name: 'AIA생명', image: '/images/insurances/aia.png', value: '8' },
  { name: '메르츠화재', image: '/images/insurances/meriz.png', value: '9' },
]
</script>

<template>
  <div class="w-full flex-1">
    <Drawer class="w-full">
      <DrawerTrigger class="w-full">
        <div
          :class="
            cn(
              'flex justify-between items-center pt-5 pb-3 px-3 w-full text-green-03 border border-transparent bg-black-02 text-sm leading-normal',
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
          {{ $t('selectInsurance.title') }}
        </p>
        <div class="px-4 pt-6 grid grid-cols-4 gap-2 h-[30vh] overflow-y-auto">
          <DrawerClose
            v-for="insurance in insurances"
            :key="insurance.value"
            @click="handleSelectInsurance(insurance.value)"
          >
            <div class="py-4 flex flex-col gap-2 items-center bg-black-02">
              <img :src="insurance.image" class="size-5" />
              <span class="font-bold text-black-11 text-xs leading-normal">{{ insurance.name }}</span>
            </div>
          </DrawerClose>
        </div>
      </DrawerContent>
    </Drawer>
    <p v-if="errorMessage" class="text-xs leading-normal text-text-05 mt-1">{{ errorMessage }}</p>
  </div>
</template>
