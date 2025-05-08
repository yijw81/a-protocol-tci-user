<script setup lang="ts">
import TextField from '@/components/TextField/TextField.vue'
import { ROUTERS } from '@/router/paths'
import { useForm } from 'vee-validate'
import { loginValidationSchema } from '@/utils/validation'
import { useAuthenticateUser } from '@/composables/Auth'
import { useRoute, useRouter } from 'vue-router'

import { useAuth } from '@/stores/Auth/useAuth'
import { ref } from 'vue'
const { login, user } = useAuth()

const { handleSubmit } = useForm({
  validationSchema: loginValidationSchema,
  initialValues: {
    ID: '',
    password: ''
  }
})

const { loginUser } = useAuthenticateUser()
const router = useRouter()
const route = useRoute()

const showPassword = ref(false)

const onSubmit = handleSubmit(async (values) => {
  try {
    let _user = await login(values.ID, values.password)
    if (_user) {
      router.push(getReturnlUrl())
    }
  } catch (error) {
    console.error(error)
  }
})

function getReturnlUrl() {
  const redirect = route.query.redirect as string
  if (redirect) {
    return redirect
  }

  return ROUTERS.HOME
}
</script>

<template>
  <div
    class="bg-gradient-to-r from-[#E4F6F3] via-[#B9E1DB] to-[#ECECD7] min-h-screen w-full flow-root"
  >
    <h1 class="gradient-text font-semibold text-[2.5rem] leading-[1.172] mt-[16.5vh] pl-10">
      센트디아
    </h1>
    <p class="font-semibold text-xs leading-normal text-[#70807F] mt-4 pl-10">
      {{ $t('common.welcome') }}
    </p>
    <div
      class="rounded-[1rem] bg-gradient-to-r from-[#FFFFFF66] to-[#FFFFFF29] w-[87%] mx-auto py-8 px-6 mt-[7.5vh]"
    >
      <form class="flex flex-col gap-6">
        <TextField
          name="ID"
          :label="$t('common.id')"
          :placeholder="$t('common.id_placeholder')"
          input-styles="bg-[#FFFFFF99]"
          label-styles="font-semibold"
        />
        <TextField
          name="password"
          :label="$t('common.password')"
          :placeholder="$t('common.password_placeholder')"
          input-styles="bg-[#FFFFFF99]"
          label-styles="font-semibold"
          :type="showPassword ? 'text' : 'password'"
          @enter="() => {
            onSubmit()
          }"
        >
          <template v-slot:icon>
            <img src="/images/eye.svg" alt="eye" class="w-6 h-6 cursor-pointer" @click="showPassword = !showPassword" v-if="showPassword" />
            <img src="/images/eye-slash.svg" alt="eye-slash" class="w-6 h-6 cursor-pointer" @click="showPassword = !showPassword" v-else />
          </template>
        </TextField>
        <div class="flex justify-between">
          <RouterLink to="/auth/find-id" class="text-xs leading-normal text-main">
            {{ $t('common.findId') }}
          </RouterLink>

          <RouterLink to="/auth/find-password" class="text-xs leading-normal text-main">
            {{ $t('common.findPassword') }}
          </RouterLink>
        </div>
      </form>
      <button class="btn btn-primary mt-4 w-full" type="button" @click="onSubmit">
        {{ $t('common.login') }}
      </button>
      <div class="flex items-center justify-center gap-2 mt-4 text-xs">
        <span>{{ $t('common.dontHaveAccount') }}</span>
        <RouterLink :to="ROUTERS.SIGNUP+`?redirect=${getReturnlUrl()}`" class="text-main">{{ $t('common.signUp') }}</RouterLink>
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
</template>

<style scoped>
.gradient-text {
  background: linear-gradient(to right, #369997, #2a6766);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
