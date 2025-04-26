<script lang="ts" setup>
import BackIcon from '@/components/Icons/BackIcon.vue'
import { useRouter } from 'vue-router'
import { ROUTERS } from '@/router/paths'

interface Props {
  title: string
  showBackButton?: boolean
  showHeader?: boolean
}

const router = useRouter()

function handleGoBack() {
  if (window.history.length <= 1) {
    router.push(ROUTERS.HOME)
    return
  } else {
    router.go(-1)
  }
}

const props = withDefaults(defineProps<Props>(), {
  showBackButton: true,
  showHeader: true
})
</script>
<template>
  <header class="py-4 sticky top-0 left-0 bg-white z-[25]" v-if="props.showHeader">
    <div class="relative flex items-center justify-center">
      <button
        class="absolute top-1/2 left-4 -translate-y-1/2"
        @click="handleGoBack"
        v-if="props.showBackButton"
      >
        <BackIcon />
      </button>
      {{ props.title }}
    </div>
  </header>
  <div class="bg-white min-h-[calc(100vh-55px)]">
    <slot></slot>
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
