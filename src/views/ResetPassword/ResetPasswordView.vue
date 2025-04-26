<script setup lang="ts">
import { ROUTERS } from '@/router/paths'
import { useForm } from 'vee-validate'
import { useI18n } from 'vue-i18n'
import { onMounted, ref, watch } from 'vue'
import axios from '@/axios'
import { useRoute } from 'vue-router'
import { resetPasswordSchema } from '@/utils/validation'
import router from '@/router'
import TextField from '@/components/TextField/TextField.vue'
const { t } = useI18n()
const route = useRoute()

const token = route.params.token;
const checked = ref<boolean | null>(null)
onMounted(async () => {
  await checkToken();
})

async function checkToken() {
  axios.get(`/api/v1/patients/find-password/${token}`).then(res => {
    checked.value = true
  }).catch(e => {
    router.push(ROUTERS.SIGNIN)
  })
}

watch(checked, (value) => {
  if (value === false) {
    router.push(ROUTERS.SIGNIN)
  }
})

const { handleSubmit } = useForm({
  validationSchema: resetPasswordSchema
})

const onSubmit = handleSubmit(async (values) => {
  try {
    const data = {
      token: token,
      password: values.password
    }
    axios.post('/api/v1/patients/reset-password', data).then(res => {
      router.push(ROUTERS.SIGNIN)
    })
  } catch (e) {
  }
})

const showPassword = ref(false)
const showVerifyPassword = ref(false)
const showSentMessage = ref(false)
const message = ref('')
</script>

<template>
  <div
    class="bg-gradient-to-r from-[#E4F6F3] via-[#B9E1DB] to-[#ECECD7] min-h-screen w-full flow-root"
  >
    <h1 class="gradient-text font-semibold text-[2.5rem] leading-[1.172] mt-[16.5vh] pl-10">
      CHEA
    </h1>
    <p class="font-semibold text-xs leading-normal text-[#70807F] mt-4 pl-10">
      {{ $t('common.welcome') }}
    </p>
    <div
      class="rounded-[1rem] bg-gradient-to-r from-[#FFFFFF66] to-[#FFFFFF29] w-[87%] mx-auto py-8 px-6 mt-[7.5vh]"
    >
      <form class="flex flex-col gap-6">
        <TextField
          name="password"
          :label="t('common.password')"
          :placeholder="t('common.password_placeholder')"
          input-styles="bg-[#FFFFFF99]"
          label-styles="font-semibold"
          :type="showPassword ? 'text' : 'password'"
        >
          <img src="/images/eye.svg" alt="eye" class="w-6 h-6 cursor-pointer" @click="showPassword = !showPassword" v-if="showPassword" />
          <img src="/images/eye-slash.svg" alt="eye-slash" class="w-6 h-6 cursor-pointer" @click="showPassword = !showPassword" v-else />
        </TextField>
        <TextField
          name="verifyPassword"
          :label="t('common.verifyPassword')"
          :placeholder="t('common.verifyPassword_placeholder')"
          input-styles="bg-[#FFFFFF99]"
          label-styles="font-semibold"
          :type="showVerifyPassword ? 'text' : 'password'"
        >
          <img src="/images/eye.svg" alt="eye" class="w-6 h-6 cursor-pointer" @click="showVerifyPassword = !showVerifyPassword" v-if="showVerifyPassword" />
          <img src="/images/eye-slash.svg" alt="eye-slash" class="w-6 h-6 cursor-pointer" @click="showVerifyPassword = !showVerifyPassword" v-else />
        </TextField>
      </form>
      <button class="btn btn-primary mt-10 w-full" type="button" @click="onSubmit">
        {{ $t('common.change') }}
      </button>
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
