<script setup lang="ts">
import { ROUTERS } from '@/router/paths'
import { useAuthenticateUser } from '@/composables/Auth'
import { useRouter } from 'vue-router'
import { Conf } from '@/config'

import { useAuth } from '@/stores/Auth/useAuth'
import { onMounted } from 'vue'
const { login, user } = useAuth()

const { loginUser } = useAuthenticateUser()
const router = useRouter()

const kakao = window.Kakao
const kakaoKey = '2e5498b10b9321c78e5e29b26bf7a0ae';
onMounted(() => {
  kakao.init(kakaoKey);
})


function snsLogin(type) {
  const redirectHost = Conf.apiBaseUrl;

  if (type === 'kakao') {
    this.kakao.Auth.authorize({
      redirectUri: `${redirectHost}/api/v1/patients/social/kakao`,
      state: `${this.getReturnUrl()}`
    });
  } else if (type === 'google') {
    const googleClientId =
      '1051624291217-hnhj2h7sb38aaad9cnbb2gib5lef70so.apps.googleusercontent.com';
    const redirectUrl = `${redirectHost}/api/v1/patients/social/google`;
    location.href = `https://accounts.google.com/o/oauth2/v2/auth?scope=profile%20email&response_type=code&client_id=${googleClientId}&redirect_uri=${redirectUrl}&state=${this.getReturnUrl()}`;
  } else if (type === 'naver') {
    const naverClientId = 'zeoYolv0N8xHW5nOjYeq';
    const clientSecret = '8ItJQriP4W';
    const redirectUrl = `${redirectHost}/api/v1/patients/social/naver`;
    location.href = `https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=${naverClientId}&redirect_uri=${redirectUrl}&state=${this.getReturnUrl()}`;
  }
}

function getReturnUrl() {
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('url')) {
    return urlParams.get('url');
  }

  return '/';
}
</script>

<template>
  <div
    class="bg-gradient-to-r from-[#E4F6F3] via-[#B9E1DB] to-[#ECECD7] min-h-screen w-full flow-root"
  >
    <h1 class="gradient-text font-semibold text-[2.5rem] leading-[1.172] mt-[16.5vh] pl-10">
      TCI
    </h1>
    <p class="font-semibold text-xs leading-normal text-[#70807F] mt-4 pl-10">
      {{ $t('common.welcome') }}
    </p>
    <div
      class="rounded-[1rem] bg-gradient-to-r from-[#FFFFFF66] to-[#FFFFFF29] w-[87%] mx-auto py-8 px-6 mt-[7.5vh]"
    >
      <div class="text-center">
        <p class="text-base font-semibold">{{ $t('signin.title') }}</p>
        <p class="text-sm">{{ $t('signin.description') }}</p>

        <div class="mt-6">
          <div class="bg-kakao flex justify-center py-2 rounded-md cursor-pointer" @click="snsLogin('kakao')">
            <img src="/images/signin/kakao.svg" alt="kakao" class="w-5 h-5 mr-2" />
            <span>카카오로 시작하기</span>
          </div>

          <div class="bg-google flex justify-center py-2 rounded-md cursor-pointer mt-2" @click="snsLogin('google')">
            <img src="/images/signin/google.svg" alt="kakao" class="w-5 h-5 mr-2" />
            <span>구글로 시작하기</span>
          </div>
        </div>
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
