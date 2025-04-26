<script setup lang="ts">
import { ROUTERS } from '@/router/paths'
import { useRouter } from 'vue-router'

import { useAuth } from '@/stores/Auth/useAuth'
import { onMounted, toRefs } from 'vue'
const { fetchUser } = useAuth()

const { user } = toRefs(useAuth())
onMounted(async () => {
  await fetchUser()
})
const router = useRouter()
</script>

<template>
  <div class="bg-green-1 min-h-screen w-full flow-root text-center">
    <p class="font-semibold text-lg leading-normal text-[#70807F] mt-[16.5vh]">
      {{ user?.name }}님, 환영합니다.
    </p>
    <p class="font-semibold text-lg leading-normal text-[#70807F] mt-2">
      <span class="text-main">치아CheA</span> 회원가입이 완료되었습니다.
    </p>

    <img
      src="@/assets/images/app/medical-documents.png"
      alt="applyicon"
      class="w-[100px] h-auto mx-auto mt-15"
    />

    <div class="flex flex-col justify-center items-center">
      <button
        class="bg-[#3CB5B2] text-white font-normal text-sm leading-normal w-[200px] h-[40px] rounded-[8px] mt-10"
        @click="router.push(ROUTERS.APPLY_TCI)"
      >
        치아보험서류 신청하기
      </button>

      <button
        class="text-[#70807F] border border-[#70807F] font-normal text-sm leading-normal w-[200px] h-[40px] rounded-[8px] mt-4"
        @click="router.push(ROUTERS.HOME)"
      >
        홈으로 바로가기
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
</template>

<style scoped>
.gradient-text {
  background: linear-gradient(to right, #369997, #2a6766);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
