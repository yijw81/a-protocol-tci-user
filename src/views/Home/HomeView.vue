<template>
  <header
    :class="[
      'py-4 sticky top-0 left-0 z-[25] transition-all duration-300 bg-green-1',
      isScrolled ? 'shadow-md' : ''
    ]"
  >
    <div class="p-6 py-0.5 flex justify-between items-center">
      <SCLogo />

      <div class="relative" @click="showModal = !showModal">
        <div
          v-if="showModal"
          class="absolute top-10 right-0 bg-white rounded-[8px] shadow-[0px_4px_10px_0px_#3CB5B20D]"
        >
          <button
            v-if="authState == AuthState.AUTHENTICATED"
            class="flex w-max items-center py-2 px-3 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base"
            @click="logout"
          >
            <span class="ml-2"> Log Out </span>
          </button>

          <button
            v-else
            class="flex w-max items-center py-2 px-3 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base"
            @click="login"
          >
            <span>LogIn</span>
          </button>
        </div>

        <div class="flex gap-x-2 items-center cursor-pointer">
          <ProfileIcon /> {{ user?.name || '로그인' }}
        </div>
      </div>
    </div>
  </header>

  <div class="pt-6 pb-16 bg-green-1">
    <section class="px-6">
      <p class="text-[#000000] text-lg font-['Pretendard'] font-bold leading-normal">
        건강한 행동이
      </p>
      <p class="text-[#000000] text-lg font-['Pretendard'] font-bold leading-normal">
        일상이 되는 경험
      </p>
    </section>

    <section
      class="rounded-2xl mt-6 pl-6 py-6.5"
      style="
        background: linear-gradient(
          180deg,
          #c6e7e2 0%,
          #c6e7e2 0%,
          #ddf0ed 58%,
          #e2f2f0 72%,
          #e8f5f3 85%,
          #f8fbfb 100%
        );
      "
    >
      <div class="flex flex-row justify-between">
        <div>
          <p class="text-[#000000] text-[23px] font-['Pretendard'] font-extrabold leading-normal">
            전문가 만나러
          </p>
          <p class="text-[#000000] text-sm font-['Pretendard'] font-semibold leading-[1.3]">
            헬스 데이터 픽업
          </p>
        </div>

        <HomeIcon1 />
      </div>

      <div class="grid grid-cols-2 gap-x-3 pr-6 mt-4">
        <div
          class="bg-[#FFFFFF] rounded-2xl px-4 pt-4 cursor-pointer"
          @click="moveTo(ROUTERS.APPLY_TCI)"
        >
          <p class="text-[#000000] text-lg font-['Pretendard'] font-bold leading-normal">
            AI 구강검진
          </p>
          <p class="text-[#000000] text-lg font-['Pretendard'] font-bold leading-normal">&nbsp;</p>

          <div class="flex justify-end">
            <HomeIcon2 class="w-[96px]" />
          </div>
        </div>

        <div class="bg-[#FFFFFF] rounded-2xl">
          <div
            class="bg-[#FFFFFF] rounded-2xl px-4 pt-4 cursor-pointer"
            @click="moveTo(ROUTERS.APPLY_HISTORY)"
          >
            <p class="text-[#000000] text-lg font-['Pretendard'] font-bold leading-normal">
              구강검진 결과
            </p>
            <p class="text-[#000000] text-lg font-['Pretendard'] font-bold leading-normal">
              조회하기
            </p>

            <div class="flex justify-end">
              <HomeIcon3 class="w-[96px]" />
            </div>
          </div>
        </div>
      </div>

      <div class="pr-6 mt-2.5">
        <div
          class="bg-[#FFFFFF] rounded-2xl px-4 pt-4 cursor-pointer"
          @click="moveTo(ROUTERS.SELF_CHECK)"
        >
          <p class="text-[#404040] text-lg font-['Pretendard'] font-bold leading-normal">
            내 혀에 세균이 얼마나 있을까?
          </p>
          <p class="text-[#404040] text-lg font-['Pretendard'] font-bold leading-normal">
            AI에게 물어보세요!
          </p>

          <div class="flex justify-end">
            <HomeIcon4 />
          </div>
        </div>
      </div>
    </section>

    <section class="mt-10 px-6">
      <p class="text-[#000000] text-xl font-['Pretendard'] font-extrabold leading-normal">
        센트디아 ScentDIAH
      </p>
      <p class="text-[#A3A3A3] text-xs font-['SF_Pro'] font-[510] leading-normal">
        소화관 마이크로바이옴 균형을 위한 헬스데이터 큐레이션
      </p>
      <p class="text-[#A3A3A3] text-xs font-['SF_Pro'] font-[510] leading-normal">
        HealthDATA Curation
      </p>
    </section>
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
        <span class="ml-2">서울시 마포구 독막로 9길 18, 2층 D7호</span>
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

<script setup lang="ts">
import ProfileIcon from '@/components/Icons/ProfileIcon.vue'
import { ROUTERS } from '@/router/paths'
import { inject, onMounted, ref, toRefs, watch } from 'vue'
import type { VueCookies } from 'vue-cookies'

import { useAuth } from '@/stores/Auth/useAuth'
import router from '@/router'
const { fetchUser, setLogoutState } = useAuth()
import { getCurrentInstance } from 'vue'
import { AuthState } from '@/stores/Auth'
import { useNotification } from '@/stores/Notification/useNotification'
import SCLogo from '@/components/Icons/SCLogo.vue'
import HomeIcon1 from '@/components/Icons/Home/HomeIcon1.vue'
import HomeIcon2 from '@/components/Icons/Home/HomeIcon2.vue'
import HomeIcon3 from '@/components/Icons/Home/HomeIcon3.vue'
import HomeIcon4 from '@/components/Icons/Home/HomeIcon4.vue'

const { fetchNotifications } = useNotification()
const { notificationList } = toRefs(useNotification())
const instance = getCurrentInstance()
const $cookies = instance?.appContext.config.globalProperties.$cookies

const { user, authState } = toRefs(useAuth())
const isScrolled = ref(false)
function handleScroll() {
  isScrolled.value = window.scrollY > 5
}

onMounted(async () => {
  await fetchUser()
  await fetchNotifications()
  window.addEventListener('scroll', handleScroll)
})

function logout() {
  setLogoutState()
  $cookies?.remove('authorization', '/', 'localhost')
  $cookies?.remove('authorization', '/', 'a-protocol.com')
  $cookies?.remove('authorization', '/', 'scentdiah.com')
  router.push(ROUTERS.SIGNIN)
}

function login() {
  router.push(ROUTERS.SIGNIN)
}

watch(user, () => {})

const showModal = ref<boolean>(false)

function moveToMain() {
  location.href = 'https://scentdiah.com'
}

function moveTo(path: string) {
  if (authState.value == AuthState.AUTHENTICATED) {
    router.push(path)
  } else {
    router.push(ROUTERS.SIGNIN)
  }
}
</script>

<style scoped></style>
