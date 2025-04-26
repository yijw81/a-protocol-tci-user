<script setup lang="ts">
import Divider from '@/components/Divider/Divider.vue'
import Select from '@/components/Select/Select.vue'
import Steps from './Steps.vue'
import DatePicker from '@/components/DatePicker/DatePicker.vue'
import TextField from '@/components/TextField/TextField.vue'
import SelectBank from '@/components/SelectBank/SelectBank.vue'
import { useForm } from 'vee-validate'
import { insuranceFormValidationSchema } from '@/utils/validation'

import { useAuth } from '@/stores/Auth'
import { computed, onMounted, ref, toRefs } from 'vue'
import { cn } from '@/utils'

const { fetchUser } = useAuth()
const { user } = toRefs(useAuth())

const emit = defineEmits(['next', 'back'])

function handleClickNext() {
  onSubmit()
}

function handleClickBack() {
  emit('back')
}

const { values, errors, handleSubmit } = useForm({
  validationSchema: insuranceFormValidationSchema,
  initialValues: {
    idNumber1: '',
    idNumber2: '',
    contact: user.value?.phoneNumber,
    bankName: '',
    accountNumber: '',
    depositorName: ''
  }
})

onMounted(async () => {
  if (user.value) {
    values.contact = user.value.phoneNumber
  }
})

const onSubmit = handleSubmit(() => {
  emit('next', values)
})
</script>

<template>
  <div class="px-6 flex flex-col justify-between min-h-[calc(100vh-55px)]">
    <div>
      <Steps :numberOfSteps="6" :currentStep="3" :currentStepTitle="$t('step1.guide')" />
      <Divider class="my-6 h-2 bg-black-02" />
      <form class="flex flex-col gap-6">
        <label
          :class="cn('block text-sm leading-normal text-black-08 ')"
        >
          주민등록번호
        </label>
        <div class="flex justify-between">
          <TextField
            name="idNumber1"
            :placeholder="$t('step1.idNumber1Placeholder')"
            validate-on-input
          />

          <p class="mx-4 flex align-middle">-</p>

          <TextField
            name="idNumber2"
            type="password"
            :placeholder="$t('step1.idNumber2Placeholder')"
          />
        </div>

        <TextField
          name="contact"
          :label="$t('step1.contact')"
          :placeholder="$t('step1.contactPlaceholder')"
        />
        <div class="flex flex-col gap-2">
          <label class="text-black-11 text-sm leading-normal mb-2">{{
              $t('step1.paymentAccount')
            }}</label>
          <SelectBank
            name="bankName"
            :placeholder="$t('step1.paymentAccountPlaceholder')"
          />
          <TextField
            name="accountNumber"
            :placeholder="$t('step1.accountNumberPlaceholder')"
          />
          <TextField
            name="depositorName"
            :placeholder="$t('step1.depositorPlaceholder')"
          />
        </div>
      </form>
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
