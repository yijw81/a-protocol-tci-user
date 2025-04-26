<script setup lang="ts">
import TextField from '@/components/TextField/TextField.vue'
import { ROUTERS } from '@/router/paths'
import { useForm } from 'vee-validate'
import { useRouter } from 'vue-router'
import RadioGroup from '@/components/RadioGroup/RadioGroup2.vue'

import { useAuth } from '@/stores/Auth/useAuth'
import { ref } from 'vue'
import axios from '@/axios'

const { login, user } = useAuth()

const { handleSubmit } = useForm({
})

const typeOptions = [
  {
    label: '이메일',
    value: 'email',
  },
  {
    label: '전화번호',
    value: 'phoneNumber',
  }
]

const selectedType = ref('email')
const validEmail = ref(true)
const showSentMessage = ref(false)
const message = ref('')

function isValidEmail(email) {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}

const onSubmit = handleSubmit(async (values) => {
  try {
    if (selectedType.value === 'email') {
      if (!isValidEmail(values.email)) {
        validEmail.value = false
        return
      }
    }

    axios.post('/api/v1/patients/find-password', values).then(res => {
      if (selectedType.value === 'email') {
        message.value = '아이디를 등록하신 이메일 주소로 전송 하였습니다.'
      } else {
        message.value = '아이디를 등록하신 휴대전화 번호로 전송 하였습니다.'
      }
      showSentMessage.value = true
    }).catch(e => {
      message.value = '등록되지 않은 휴대전화 / 이메일주소 입니다.'
      showSentMessage.value = true
    })
  } catch (error) {
    console.error(error)
  }
})
</script>

<template>
  <div
    class="bg-gradient-to-r from-[#E4F6F3] via-[#B9E1DB] to-[#ECECD7] min-h-screen w-full flow-root"
  >
    <h1 class="gradient-text font-semibold text-[2.5rem] leading-[1.172] mt-[16.5vh] pl-10">
      치아CheA
    </h1>
    <p class="font-semibold text-xs leading-normal text-[#70807F] mt-4 pl-10">
      {{ $t('common.welcome') }}
    </p>
    <div
      class="rounded-[1rem] bg-gradient-to-r from-[#FFFFFF66] to-[#FFFFFF29] w-[87%] mx-auto py-8 px-6 mt-[7.5vh]"
    >
      <form class="flex flex-col gap-6">
        <RadioGroup
          name="type"
          :options="typeOptions"
          class="flex gap-2 items-center"
          label-styles="w-[60px] m-0 text-xs placeholder:text-xs"
          input-styles="text-xs"
          v-model="selectedType"
        />

        <TextField
          v-if="selectedType === 'email'"
          name="email"
          :label="$t('common.email')"
          :placeholder="$t('common.email_placeholder2')"
          input-styles="bg-[#FFFFFF99]"
          label-styles="font-semibold"
          @enter="() => {
            onSubmit()
          }"
        />
        <TextField
          v-if="selectedType === 'phoneNumber'"
          name="phoneNumber"
          :label="$t('common.phone')"
          :placeholder="$t('common.mobile_placeholder2')"
          input-styles="bg-[#FFFFFF99]"
          label-styles="font-semibold"
          @enter="() => {
            onSubmit()
          }"
        >
        </TextField>
        <TextField
          name="loginUserId"
          :label="$t('common.id')"
          :placeholder="$t('common.id_placeholder')"
          input-styles="bg-[#FFFFFF99]"
          label-styles="font-semibold"
          @enter="() => {
            onSubmit()
          }"
        >
        </TextField>
      </form>
      <button class="btn btn-primary mt-10 w-full" type="button" @click="onSubmit">
        {{ $t('common.findPassword') }}
      </button>
      <div class="flex items-center justify-center gap-2 mt-4 text-xs">
        <RouterLink :to="ROUTERS.SIGNIN" class="text-main">{{ $t('common.login') }}</RouterLink>
        <p class="mx-2">|</p>
        <RouterLink :to="ROUTERS.FINDID" class="text-main">{{ $t('common.findId') }}</RouterLink>
        <p class="mx-2">|</p>
        <RouterLink :to="ROUTERS.SIGNUP" class="text-main">{{ $t('common.signUp') }}</RouterLink>
      </div>
    </div>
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

  <Modal v-if="showSentMessage" @close="showSentMessage = false">
    <p class="text-center">{{ message }}</p>
  </Modal>
</template>

<style scoped>
.gradient-text {
  background: linear-gradient(to right, #369997, #2a6766);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
