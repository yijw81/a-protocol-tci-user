<script setup lang="ts">
import BackIcon from '@/components/Icons/BackIcon.vue'
import TextField from '@/components/TextField/TextField.vue'
import Checkbox from '@/components/Checkboxes/Checkbox.vue'
import { ROUTERS } from '@/router/paths'
import crypto from 'crypto'
import AuthPhoneNumberInput from '@/components/AuthPhoneNumberInput/AuthPhoneNumberInput.vue'
import CheckIcon from '@/components/Icons/CheckIcon.vue'

import { onMounted, type Ref, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { registrationValidationSchema } from '@/utils/validation'
import { useForm } from 'vee-validate'
import axios from '@/axios'

import { useAuth } from '@/stores/Auth/useAuth'
const { signup, user } = useAuth()

const { values, handleSubmit, errors } = useForm({
  initialValues: {
    name: '',
    phoneNumber: '',
    loginUserId: '',
    password: '',
    verifyPassword: '',
    email: '',
    ci: '',
  },
  validationSchema: registrationValidationSchema
})

const authInfo: Ref<{mid: string, mTxId: string, authHash: string}> = ref({mid: '', mTxId: '', authHash: ''})

onMounted(async() => {
  const storageAuthInfo = localStorage.getItem('authInfo')
  if (storageAuthInfo) {
    const { name, phone, birth, ci } = JSON.parse(storageAuthInfo)
    values.name = name
    values.phoneNumber = phone
    values.ci = ci
    verifyInfo.value.ci = ci
    verifyInfo.value.phoneNumber = phone
    verifyInfo.value.birth = birth
  }

  await axios.get('/api/v1/patients/auth/auth-hash').then(res => {
    authInfo.value.mid = res.data.mid
    authInfo.value.mTxId = res.data.mTxId
    authInfo.value.authHash = res.data.authHash
  })
})

const isPhoneValid = ref(false)
const phoneInputRef = ref<HTMLInputElement | null>(null)

const onSubmit = handleSubmit(async () => {
  // if (!isPhoneValid.value) return
  const _user = await signup(values, verifyInfo.value)
  if (_user) {
    // @ts-ignore
    await router.push(ROUTERS.WELCOME)
  }

  // isRegisterSuccessfully.value = true
})

const handleClickRegistration = async () => {
  // @ts-ignore
  // const result = await phoneInputRef.value?.validatePhoneNumber()
  // isPhoneValid.value = result.valid
  await onSubmit()
}

const isAgreeAll = ref(false)
const isAgreeOver14 = ref(false)
const isAgreeServiceTerms = ref(false)
const isAgreePrivacyPolicy = ref(false)

watch(isAgreeAll, (value) => {
  if (value) {
    isAgreeOver14.value = true
    isAgreeServiceTerms.value = true
    isAgreePrivacyPolicy.value = true
  } else if (isAgreeOver14.value && isAgreeServiceTerms.value && isAgreePrivacyPolicy.value) {
    isAgreeOver14.value = false
    isAgreeServiceTerms.value = false
    isAgreePrivacyPolicy.value = false
  }
})

watch([isAgreeOver14, isAgreeServiceTerms, isAgreePrivacyPolicy], (values) => {
  if (values.every((value) => value)) {
    isAgreeAll.value = true
  } else {
    isAgreeAll.value = false
  }
})

const isRegisterSuccessfully = ref(false)
const router = useRouter()

function handleClickBack() {
  if (!isRegisterSuccessfully.value) {
    router.replace(ROUTERS.SIGNIN)
  } else {
    router.replace(ROUTERS.HOME)
  }
}

const isIDAvailable = ref<boolean | null>(null)

watch(
  () => values.loginUserId,
  () => {
    isIDAvailable.value = null
  }
)

function handleCheckID() {
  axios.get(`/api/v1/patients/valid-id?userId=${values.loginUserId}`).then(res => {
    isIDAvailable.value = res.data.isValid
  })
}

async function certificateByInicis() {
  const host = `${window.location.protocol}//${window.location.host}`;

  const form = document.createElement('form')
  form.method = 'post'
  form.action = 'https://sa.inicis.com/auth'
  form.target = '_self'

  const payload = {
    version: '1.0',
    mid: authInfo.value.mid,
    reqSvcCd: '01',
    mTxId: authInfo.value.mTxId,
    successUrl: `${host}/api/auth/success`,
    failUrl: `${host}/api/auth/fail`,
    authHash: authInfo.value.authHash,
    flgFixedUser: 'N',
    reservedMsg: 'isUseToken=Y',
  }

  Object.entries(payload).forEach(([key, value]) => {
    const input = document.createElement('input')
    input.type = 'hidden'
    input.name = key
    input.value = value
    form.appendChild(input)
  })

  document.body.appendChild(form)
  form.submit()
  document.body.removeChild(form)
}

const verifyInfo = ref({
  ci: '',
  phoneNumber: '',
  gender: 0,
  birth: '',
})

async function getUserInfo(impUid) {
  await axios.get(`/api/v1/experts/certification?impUid=${impUid}`)
    .then((res) => {
      let data = res.data.result.response;
      verifyInfo.value.ci = data.unique_key;
      verifyInfo.value.phoneNumber = data.phone ? data.phone : values.phoneNumber;
      verifyInfo.value.gender = data.gender == 'male' ? 0 : 1

      let birth = new Date(data.birth * 1000);
      verifyInfo.value.birth = `${birth.getFullYear()}-${birth.getMonth() + 1}-${birth.getDate()}`;
      console.log("verifyInfo: ", verifyInfo.value)
    })
    .catch((err) => {
      console.error(err);
    });
}

const showPassword = ref(false)
</script>

<template>
  <header class="py-4 sticky top-0 left-0 bg-white z-[25]">
    <div class="relative flex items-center justify-center">
      <button class="absolute top-1/2 left-4 -translate-y-1/2" @click="handleClickBack">
        <BackIcon />
      </button>
      {{ $t('common.signUp2') }}
    </div>
  </header>
  <form class="px-6 pb-10 flex flex-col gap-6" v-if="!isRegisterSuccessfully">
    <TextField
      name="name"
      :label="$t('common.name')"
      :placeholder="$t('common.name_placeholder')"
      label-styles="font-semibold"
    />
    <TextField
      name="ci"
      type="hidden"
    />
    <TextField
      name="phoneNumber"
      type="hidden"
    />
    <AuthPhoneNumberInput
      ref="phoneInputRef"
      :send-authentication-code="
        async (phoneNumber: string) => {
          // Handle sending authentication code here.
          await certificateByInicis();
          return verifyInfo.ci;
        }
      "
      :confirm-authentication-code="
        async () => {
          // Handle confirming authentication code here. If failed, please throw an error.
        }
      "
      @valid-phone-number="
        (phoneNumber) => {
          //This is a callback function that is called when the inputted phone number is valid.
        }
      "
    />
    <div class="flex flex-col gap-4">
      <label class="text-sm leading-normal text-black-08 font-semibold">{{
          $t('common.id')
        }}</label>
      <div class="flex items-start gap-4">
        <TextField
          name="loginUserId"
          :placeholder="$t('common.id_placeholder')"
          label-styles="font-semibold"
        />
        <button class="btn btn-primary" type="button" @click="handleCheckID" v-if="!isIDAvailable">
          {{ $t('common.duplicateCheck') }}
        </button>
      </div>
      <p class="text-main text-sm leading-normal" v-if="isIDAvailable && !errors.loginUserId">
        {{ $t('common.idAvailable') }}
      </p>
      <p
        class="text-text-05 text-sm leading-normal"
        v-if="isIDAvailable !== null && !isIDAvailable && !errors.loginUserId"
      >
        {{ $t('common.duplicateID') }}
      </p>
    </div>
    <div>
      <TextField
        name="password"
        :label="$t('common.password')"
        :placeholder="$t('common.password_placeholder')"
        :type="showPassword ? 'text' : 'password'"
        label-styles="font-semibold"
      >
        <template v-slot:icon>
          <img src="/images/eye.svg" alt="eye" class="w-6 h-6 cursor-pointer" @click="showPassword = !showPassword" v-if="showPassword" />
          <img src="/images/eye-slash.svg" alt="eye-slash" class="w-6 h-6 cursor-pointer" @click="showPassword = !showPassword" v-else />
        </template>
      </TextField>
      <p class="text-xs mt-1">영문, 숫자, 특수문자를 모두 포함하여 8자리 이상</p>
    </div>
    <TextField
      name="verifyPassword"
      :label="$t('common.verifyPassword')"
      :placeholder="$t('common.verifyPassword_placeholder')"
      type="password"
      label-styles="font-semibold"
    />
    <TextField
      name="email"
      :label="$t('common.email')"
      :placeholder="$t('common.email_placeholder')"
      type="email"
      label-styles="font-semibold"
    />
    <div class="flex flex-col gap-4">
      <label class="text-sm leading-normal text-black-08 font-semibold">{{
          $t('common.agreeTermAndCondition')
        }}</label>
      <div class="flex flex-col gap-2">
        <label class="flex items-center gap-2">
          <Checkbox v-model="isAgreeAll" />
          <p class="text-sm leading-normal text-black-11">
            <span target="_blank">{{ $t('common.fullAgreement') }}</span>
          </p>
        </label>
        <label class="flex items-center gap-2">
          <Checkbox v-model="isAgreeOver14" />
          <p class="text-sm leading-normal text-black-11">
            <span class="text-text-05">* </span>
            <span target="_blank">{{ $t('common.14yearsOld') }}</span>
          </p>
        </label>
        <label class="flex items-center gap-2">
          <Checkbox v-model="isAgreeServiceTerms" />
          <i18n-t
            keypath="common.serviceAgreement"
            tag="span"
            class="text-sm leading-normal text-black-11"
          >
            <template #termOfService>
              <span class="text-text-05">* </span>
              <a href="https://example.com/" class="text-main underline" target="_blank">{{
                  $t('common.termOfService')
                }}</a>
            </template>
          </i18n-t>
        </label>
        <label class="flex items-center gap-2">
          <Checkbox v-model="isAgreePrivacyPolicy" />
          <i18n-t
            keypath="common.privacyPolicyAgreement"
            tag="span"
            class="text-sm leading-normal text-black-11"
          >
            <template #privacyPolicy>
              <span class="text-text-05">* </span>
              <a href="https://example.com/" class="text-main underline" target="_blank">{{
                  $t('common.privacyPolicy')
                }}</a>
            </template>
          </i18n-t>
        </label>
      </div>
    </div>
    <button
      class="btn btn-primary w-full"
      :disabled="!isAgreeAll"
      type="button"
      @click="handleClickRegistration"
    >
      {{ $t('common.join') }}
    </button>
    <div class="flex items-center justify-center gap-2 mt-4 text-xs">
      <span>{{ $t('common.alreadyHaveAccount') }}</span>
      <RouterLink :to="ROUTERS.SIGNIN" class="text-main">{{ $t('common.login2') }}</RouterLink>
    </div>
  </form>
  <div v-else class="flex flex-col items-center mt-[25vh]">
    <CheckIcon />
    <p class="mt-10 text-black-11 text-lg leading-normal font-bold">
      {{ $t('common.welcomeUser', { username: 'Kai' }) }}
    </p>
    <p class="text-main font-semibold text-sm leading-normal">
      {{ $t('common.yourAccountCreated') }}
    </p>
  </div>

  <footer class="py-4 sticky top-0 left-0 bg-green-1 z-[25] border-t border-[#ddd]">
    <div class="py-5 px-4">
      <p>
        <b>주식회사 센트디아</b>
      </p>
      <div class="flex text-sm">
        <span>대표:</span>
        <span class="ml-2">김선경</span>
      </div>
      <div class="flex text-sm">
        <span>주소:</span>
        <span class="ml-2">서울시 마포구 마포대로 173, 907호</span>
      </div>
      <div class="flex text-sm">
        <span>사업자등록번호:</span>
        <span class="ml-2">834-87-02192</span>
      </div>
      <div class="flex text-sm">
        <span>통신판매업 신고번호:</span>
        <span class="ml-2">제 2025-서울마포-0292 호</span>
      </div>
      <div class="flex text-sm">
        <span>전화번호:</span>
        <span class="ml-2">02-546-2707</span>
      </div>
      <div class="flex text-sm gap-x-4">
        <a href="/terms" class="hover:underline">이용약관</a>
        <a href="/privacy" class="hover:underline">개인정보처리방침</a>
      </div>
    </div>
  </footer>
</template>
