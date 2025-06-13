<script setup lang="ts">
import ProfileIcon from '@/components/Icons/ProfileIcon.vue'
import { ROUTERS } from '@/router/paths'
import { inject, onMounted, ref, toRefs, watch } from 'vue'
import type { VueCookies } from 'vue-cookies'

import { useAuth } from '@/stores/Auth/useAuth'
import router from '@/router'
const { fetchUser, setLogoutState } = useAuth()
import { getCurrentInstance } from 'vue';
import { AuthState } from '@/stores/Auth'
import { useNotification } from '@/stores/Notification/useNotification'

const { fetchNotifications } = useNotification()
const { notificationList } = toRefs(useNotification())
const instance = getCurrentInstance();
const $cookies = instance?.appContext.config.globalProperties.$cookies;

const { user, authState } = toRefs(useAuth())
onMounted(async () => {
  await fetchUser()
  await fetchNotifications()
})

function logout() {
  setLogoutState()
  $cookies?.remove('authorization', '/', 'localhost');
  $cookies?.remove('authorization', '/', 'a-protocol.com');
  $cookies?.remove('authorization', '/', 'scentdiah.com');
  router.push(ROUTERS.SIGNIN)
}

function login() {
  router.push(ROUTERS.SIGNIN)
}

watch(user, () => {
})

const showModal = ref<boolean>(false)

function moveTo(path: string) {
  if (authState.value == AuthState.AUTHENTICATED) {
    router.push(path)
  } else {
    router.push(ROUTERS.SIGNIN)
  }
}
</script>

<template>
  <header class="py-4 sticky top-0 left-0 bg-green-1 z-[50] shadow-md">
    <div class="px-6 flex justify-between items-center">
      <!-- 로고 및 타이틀 -->
<!--      <h1 class="text-xl font-bold text-black-11">ScentDIAH</h1>-->
      <img src="@/assets/images/logo.png" alt="history" class="h-[20px]" />

      <!-- 프로필 메뉴 -->
      <div class="relative">
        <ProfileIcon class="cursor-pointer" @click="showModal = !showModal" />

        <transition name="fade">
          <div
            v-if="showModal"
            class="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg py-2 z-50"
          >
            <button
              v-if="authState === AuthState.AUTHENTICATED"
              class="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
              @click="logout"
            >
              로그아웃
            </button>
            <button
              v-else
              class="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
              @click="login"
            >
              로그인
            </button>
          </div>
        </transition>
      </div>
    </div>
  </header>

  <!--
    <header class="py-4 z-9999 sticky top-0 left-0 bg-green-1 z-[25]">
      <div class="px-6 py-0.5 flex justify-between items-center">
        <p class="h-[25px] font-semibold text-base">TCI</p>

        <div class="relative" @click="showModal = !showModal">
          <div v-if="showModal" class="absolute top-10 right-0 bg-white rounded-[8px] shadow-[0px_4px_10px_0px_#3CB5B20D]">
            <button v-if="authState == AuthState.AUTHENTICATED" class="flex w-max items-center py-2 px-3 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base" @click="logout">
              <span class="ml-2"> Log Out </span>
            </button>

            <button v-else class="flex w-max items-center py-2 px-3 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base" @click="login">
              <span>LogIn</span>
            </button>
          </div>

          <ProfileIcon/>
        </div>
      </div>
    </header>
    -->

  <div class="bg-green-1 px-6 min-h-[calc(100vh-3.75rem)]">
    <div class="pt-3 space-y-1 text-black-11">
      <p class="text-[1.2rem] font-semibold">센트디아 ScentDIAH</p>
      <p class="text-base font-medium">소화관 마이크로바이옴 균형을 위한</p>
      <p class="text-base font-medium">헬스데이터 큐레이션</p>
      <p class="text-base text-gray-500">Curated HealthDATA</p>
    </div>

    <div class="flex items-center justify-between gap-4 py-8">
      <!-- 텍스트 설명 영역 -->
      <div class="w-[60%] text-left space-y-2">
        <p class="text-[1.25rem] font-bold text-black-11 leading-snug">
          치아 CheA
        </p>
        <p class="text-[1.125rem] font-medium text-black-10 leading-snug">
          치과에서 AI 구강검진하기
        </p>
        <p class="text-sm text-black-08 font-normal leading-relaxed break-keep">
          치과, 검진센터, 보건소 등에서<br />
          치과전문가와 함께 진행해주세요.
        </p>
      </div>

      <!-- 이미지 영역 -->
      <div class="relative w-[90px] h-[90px] shrink-0">
        <div
          class="absolute -top-[16px] -left-[16px] w-[90px] h-[90px] rounded-full bg-gradient-to-r from-[#E4F6F3] via-[#B9E1DB] to-[#ECECD7] blur-2xl"
        ></div>
        <img
          src="@/assets/images/main/main-image1.png"
          alt="homeicon"
          class="relative w-full h-auto z-10"
        />
      </div>
    </div>


    <div class="relative grid grid-cols-2 gap-4">
      <div
        class="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2 size-[90px] rounded-full bg-gradient-to-r from-[#E4F6F3] via-[#B9E1DB] to-[#ECECD7] blur-2xl"
      ></div>
      <button @click="moveTo(ROUTERS.APPLY_TCI)" class="relative text-left">
        <div
          class="bg-white rounded-[1rem] shadow-[0px_4px_10px_0px_#3CB5B20D] px-[17px] pt-[26px] pb-[20px] h-full text-balance whitespace-pre-line"
        >
          <div class="font-semibold text-[0.9375rem] text-black-11">
            <p class="flex">
              <img
                src="@/assets/images/main/main-image2.png"
                alt="applyicon"
                class="w-[20px] h-auto"
              />
              디지털 TCI
            </p>
            <p>전문가에게 신청하기</p>
          </div>
          <p class="text-xs text-black-08 leading-normal mt-1 break-keep">치과, 검진센터, 보건소 등에서 치과전문가와 함께 AI 구강검진을 진행 해보세요.</p>
        </div>
      </button>
      <button @click="moveTo(ROUTERS.APPLY_HISTORY)" class="relative text-left">
        <div
          class="bg-white rounded-[1rem] shadow-[0px_4px_10px_0px_#3CB5B20D] px-[17px] pt-[26px] pb-[20px] h-full whitespace-pre-line"
        >
          <div class="font-semibold text-[0.9375rem] text-black-11">
            <p class="flex">
              <img src="@/assets/images/main/main-image3.png" alt="history" class="w-[20px] h-auto" />
              디지털 TCI
            </p>
            <p>기록 조회하기</p>
          </div>

        </div>
      </button>
      <button @click="moveTo(ROUTERS.SELF_CHECK)" class="relative text-left">
        <div
          class="bg-white rounded-[1rem] shadow-[0px_4px_10px_0px_#3CB5B20D] px-[17px] pt-[26px] pb-[20px] h-full whitespace-pre-line"
        >
          <div class="font-semibold text-[0.9375rem] text-black-11">
            <p class="flex">
              <img src="@/assets/images/main/main-image5.png" alt="history" class="w-[20px] h-auto" />
              디지털 TCI
            </p>
          </div>

          <p class="text-xs text-black-08 leading-normal mt-1 break-keep">내 혀에 세균이 얼마나 있을까? AI에게 물어보세요!</p>
        </div>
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

<style scoped></style>
