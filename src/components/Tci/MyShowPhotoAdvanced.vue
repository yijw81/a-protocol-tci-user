<template>
  <!-- 썸네일 (자르기 전 or 잘린 이미지) -->
  <div
    class="relative w-full aspect-square overflow-hidden flex items-center justify-center bg-gray-200 rounded-lg"
  >
    <img
      :src="croppedUrl || url"
      alt="Image"
      class="object-cover w-full h-full cursor-pointer"
      v-if="croppedUrl || url"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, toRefs, watch, onBeforeUnmount, nextTick } from 'vue'
import type { Coordinates } from 'vue-advanced-cropper'

const props = defineProps<{
  url: string,
  initialCoordinates?: Coordinates
}>()

// 상태 관리
const croppedUrl = ref<string | null>(null)
const cropCoordinates = ref<Coordinates | null>(props.initialCoordinates ?? null)

// 초기 좌표가 있을 경우 이미지 자르기
onMounted(async () => {
  if (props.initialCoordinates) {
    generateCroppedImage(props.url, props.initialCoordinates)
    await nextTick()
  }
})

onBeforeUnmount(() => {
})

// 좌표 바뀔 때 자른 이미지 동기화
watch(cropCoordinates, (newValue) => {
  if (newValue) {
    generateCroppedImage(props.url, newValue)
  }
})

// 좌표로 이미지 자르기 (canvas)
const generateCroppedImage = (src: string, coordinates: Coordinates) => {
  const image = new Image()
  image.crossOrigin = 'anonymous'
  image.onload = () => {
    const canvas = document.createElement('canvas')
    canvas.width = coordinates.width
    canvas.height = coordinates.height
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.drawImage(image, coordinates.left, coordinates.top, coordinates.width, coordinates.height, 0, 0, coordinates.width, coordinates.height)
      croppedUrl.value = canvas.toDataURL('image/png')
    }
  }
  image.src = src
}
</script>

<style scoped>
.cropper {
  height: 100%;
  width: 100%;
}
</style>
