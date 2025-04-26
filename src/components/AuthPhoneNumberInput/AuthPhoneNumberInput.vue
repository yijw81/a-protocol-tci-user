<script setup lang="ts">
import { useField, useForm } from 'vee-validate'
import { type HTMLAttributes, onMounted } from 'vue'
import * as yup from 'yup'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { defineProps, defineEmits, defineExpose, ref } from 'vue'
import { useTimeoutInterval } from '@/composables/useTimeoutInterval'
import { mask } from 'vue-the-mask'

const vMask = mask

enum AuthenticationCodeStatus {
  INPUT = 'input',
  SENT = 'sent',
  CONFIRMED = 'confirmed'
}

const emit = defineEmits(['validPhoneNumber'])

interface Props {
  disabled?: boolean
  class?: HTMLAttributes['class']
  authenticated?: boolean
  modelValue?: string
  isRequired?: boolean
  defaultPhoneNumber?: string
  inputStyles?: HTMLAttributes['class']
  sendAuthenticationCode: (phoneNumber: string) => Promise<boolean | void | any>
  confirmAuthenticationCode: (code: string | number) => Promise<boolean | void | any>
}

const props = withDefaults(defineProps<Props>(), {
  isTextArea: false,
  isRequired: true
})

const { validate, setFieldValue, setFieldError } = useForm({
  initialValues: {
    phoneNumber: props.defaultPhoneNumber || '',
    isAuthenticated: true
  },
  validationSchema: yup.object({
    phoneNumber: yup
      .string()
      .required('Phone number is required')
      .matches(/^\d{3}-\d{4}-\d{4}$/, 'Phone number must be in the format XXX-XXXX-XXXX'),
    isAuthenticated: yup.boolean().oneOf([true], 'common.authentication_code_not_match')
  })
})

defineExpose({
  validatePhoneNumber: validate
})

const {
  value: phoneNumber,
  errorMessage: phoneNumberErrorMessage,
  validate: validatePhoneNumber
} = useField<string>('phoneNumber', undefined, {
  validateOnValueUpdate: false
})

const { errorMessage: authenticateErrorMessage } = useField<string>('isAuthenticated', undefined, {
  validateOnValueUpdate: false
})

async function handleSendAuthenticationCode() {
  try {
    const result = await validatePhoneNumber()
    if (result.errors.length > 0) {
      return
    }
    const ci = await props.sendAuthenticationCode(phoneNumber.value)
    if (ci) {
      authenticationCodeStatus.value = AuthenticationCodeStatus.CONFIRMED
    }
    // startInterval()
  } catch (e) {}
}

const authenticationCodeStatus = ref<AuthenticationCodeStatus>(AuthenticationCodeStatus.INPUT)

const changingTime = ref(3 * 60)
const { startInterval, stopInterval } = useTimeoutInterval(() => {
  changingTime.value -= 1
}, 1000)

function secondsToTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  if (remainingSeconds < 10) {
    return `${minutes}:0${remainingSeconds}`
  }
  return `${minutes}:${remainingSeconds}`
}

async function handleConfirmAuthenticationCode() {
  try {
    await props.confirmAuthenticationCode(authCode.value)
    authenticationCodeStatus.value = AuthenticationCodeStatus.CONFIRMED
    stopInterval()
    setFieldValue('isAuthenticated', true)
    emit('validPhoneNumber', phoneNumber.value)
  } catch (error) {
    setFieldError('isAuthenticated', 'common.authentication_code_not_match')
  }
}

const authCode = ref('')
</script>

<template>
  <div :class="cn('w-full flex-1', props.class)">
    <label class="mb-4 text-sm font-semibold leading-normal text-black-08 block">
      {{ $t('common.mobile') }}
    </label>
    <div class="flex items-center gap-4">
      <Input
        v-model="phoneNumber"
        v-mask="'###-####-####'"
        maxlength="13"
        type="tel"
        :placeholder="$t('common.mobile_placeholder')"
        :disabled="authenticationCodeStatus !== AuthenticationCodeStatus.INPUT || disabled"
        :class="
          cn(
            'placeholder:text-green-03 w-full flex-1 rounded  text-black-08 border-none text-sm bg-black-02 py-2.5 px-3 font-normal outline-none transition disabled:cursor-default disabled:bg-whiter',
            {
              'border border-sub_red': phoneNumberErrorMessage
            },
            props.inputStyles
          )
        "
      />
      <button
        :disabled="
          disabled ||
          phoneNumber.length === 0 ||
          authenticationCodeStatus == AuthenticationCodeStatus.CONFIRMED
        "
        type="button"
        class="btn btn-primary"
        @click="handleSendAuthenticationCode"
      >
        {{ $t('common.verify') }}
      </button>
    </div>
    <p v-if="phoneNumberErrorMessage" class="mt-4 text-sm leading-normal text-text-05">
      {{ $t(phoneNumberErrorMessage) }}
    </p>
    <p
      v-if="authenticateErrorMessage && !phoneNumberErrorMessage"
      class="mt-4 text-sm leading-normal text-text-05"
    >
      {{ $t(authenticateErrorMessage) }}
    </p>
    <p
      v-if="authenticationCodeStatus == AuthenticationCodeStatus.CONFIRMED || (disabled && (defaultPhoneNumber?.length || 0) > 0)"
      class="mt-4 text-sm leading-normal text-main"
    >
      {{ $t('common.authentication_code_complete') }}
    </p>

    <!--
    <label class="mb-4 mt-6 text-sm font-semibold leading-normal text-black-08 block">
      {{ $t('common.verifyCode') }}
    </label>
    <div class="flex items-center gap-4">
      <div class="relative flex-1">
        <Input
          :disabled="authenticationCodeStatus !== AuthenticationCodeStatus.SENT"
          v-model="authCode"
          type="number"
          :placeholder="$t('common.verifyCode_placeholder')"
          :class="
            cn(
              'placeholder:text-green-03 w-full flex-1 rounded  text-black-08 border-none text-sm bg-black-02 py-2.5 px-3 font-normal outline-none transition disabled:cursor-default disabled:bg-whiter',
              {
                'border border-sub_red': authenticateErrorMessage
              },
              props.inputStyles
            )
          "
        />
        <span
          v-if="authenticationCodeStatus === AuthenticationCodeStatus.SENT"
          class="absolute inset-y-0 end-0 flex items-center justify-center pr-[12px] text-sm leading-normal text-main"
        >
          {{ secondsToTime(changingTime) }}
        </span>
      </div>
      <button
        :disabled="authenticationCodeStatus !== AuthenticationCodeStatus.SENT"
        type="button"
        class="btn btn-primary"
        @click="handleConfirmAuthenticationCode"
      >
        {{ $t('common.verify') }}
      </button>
    </div>
    -->
  </div>
</template>

<style scoped>
/* Hide the increment and decrement buttons on inputs of type number */
/* Chrome, Safari, Edge, Opera */
input[type='number']::-webkit-inner-spin-button,
input[type='number']::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* Firefox */
input[type='number'] {
  -moz-appearance: textfield;
}

/* Microsoft Edge and IE */
input[type='number']::-ms-clear,
input[type='number']::-ms-reveal {
  display: none;
}
</style>
