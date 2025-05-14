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

  <div class="bg-green-1 px-6 min-h-[calc(100vh-3.75rem)]">
    <div class="flex items-end justify-between pl-[13px] pr-[19px] py-[28px]">
      <i18n-t
        keypath="home.mainTitle"
        tag="p"
        class="font-semibold text-[1.31rem] leading-normal text-black-10 w-[180px] space"
      >
        <template #expert>
          <span class="text-main">{{ $t('home.expert') }}</span>
        </template>
      </i18n-t>
      <div class="relative w-[93px]">
        <div
          class="absolute -top-[20px] -left-[20px] size-[90px] rounded-full bg-gradient-to-r from-[#E4F6F3] via-[#B9E1DB] to-[#ECECD7] blur-2xl"
        ></div>
        <img src="@/assets/images/main/main-image1.png" alt="homeicon" class="relative w-full h-auto" />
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
          <span class="font-semibold text-[0.9375rem] text-black-11">{{
            $t('home.goToApply')
          }}</span>
          <div class="flex justify-end mt-6">
            <img
              src="@/assets/images/main/main-image2.png"
              alt="applyicon"
              class="w-[50px] h-auto"
            />
          </div>
        </div>
      </button>
      <button @click="moveTo(ROUTERS.APPLY_HISTORY)" class="relative text-left">
        <div
          class="bg-white rounded-[1rem] shadow-[0px_4px_10px_0px_#3CB5B20D] px-[17px] pt-[26px] pb-[20px] h-full whitespace-pre-line"
        >
          <span class="font-semibold text-[0.9375rem] text-black-11">{{
            $t('home.checkHistory')
          }}</span>
          <div class="flex justify-end mt-6">
            <img src="@/assets/images/main/main-image3.png" alt="history" class="w-[50px] h-auto" />
          </div>
        </div>
      </button>
      <button @click="moveTo(ROUTERS.SELF_CHECK)" class="relative text-left">
        <div
          class="bg-white rounded-[1rem] shadow-[0px_4px_10px_0px_#3CB5B20D] px-[17px] pt-[26px] pb-[20px] h-full whitespace-pre-line"
        >
          <span class="font-semibold text-[0.9375rem] text-black-11">{{
              $t('home.checkAi')
            }}</span>
          <div class="flex justify-end mt-6">
            <img src="@/assets/images/main/main-image5.png" alt="ai" class="w-[50px] h-auto" />
          </div>
        </div>
      </button>
    </div>

    <div class="py-6 mt4 flex flex-col gap-4">
      <div class="flex items-center gap-2">
        <AlarmIcon />
        <span class="text-black-08 font-semibold text-[0.9375rem] leading-normal">{{
          $t('home.whatNew')
        }}</span>
      </div>
      <div class="flex flex-col gap-2" v-if="notificationList.length > 0">
        <RouterLink :to="notification.link" v-for="notification in notificationList">
          <div
            class="py-[19px] px-4 flex flex-col gap-2 rounded-[16px] bg-white shadow-[0px_4px_10px_0px_#3CB5B20D]"
          >
            <div class="flex items-center gap-2">
              <div
                class="py-1 px-2 bg-green-0 rounded text-[0.625rem] leading-normal text-main"
                v-if="notification.isNew"
              >
                NEW
              </div>
              <span class="text-[0.625rem] leading-normal text-black-06">{{
                notification.createdAt.substring(0, 10)
              }}</span>
            </div>
            <p class="font-semibold text-sm leading-normal text-black-09">
              {{ notification.message }}
            </p>
          </div>
        </RouterLink>
      </div>
      <p v-else class="text-green-03 font-semibold text-sm leading-normal">
        {{ $t('home.noNews') }}
      </p>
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
