<template>
  <!-- 썸네일 (자르기 전 or 잘린 이미지) -->
  <div
    class="relative w-full aspect-square overflow-hidden flex items-center justify-center bg-gray-200 rounded-lg"
  >
    <img
      :src="croppedUrl || url"
      alt="Image"
      class="object-cover w-full h-full cursor-pointer"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, toRefs, watch, onBeforeUnmount, nextTick } from 'vue'
import { Cropper } from 'vue-advanced-cropper'
import type { Coordinates } from 'vue-advanced-cropper'
import 'vue-advanced-cropper/dist/style.css'

const props = defineProps<{
  url: string,
  initialCoordinates?: Coordinates
}>()

// 상태 관리
const isCropping = ref(false)
const croppedUrl = ref<string | null>(null)
const cropCoordinates = ref<Coordinates | null>(props.initialCoordinates ?? null)
const cropperRef = ref()

// 초기 좌표가 있을 경우 이미지 자르기
onMounted(() => {
  if (props.initialCoordinates) {
    generateCroppedImage(props.url, props.initialCoordinates)
  }
})

// Cropper 준비됨
const onCropperReady = () => {
  if (props.initialCoordinates && cropperRef.value) {
    cropperRef.value.setCoordinates(props.initialCoordinates)

    const result = cropperRef.value.getResult()
    if (result?.canvas) {
      croppedUrl.value = result.canvas.toDataURL('image/png')
    }

    if (result?.coordinates) {
      cropCoordinates.value = result.coordinates
    }
  }
}

// 팝업 열기
const handleOpenCropper = async () => {
  isCropping.value = true
  await nextTick()
  if (props.initialCoordinates && cropperRef.value) {
    cropperRef.value.setCoordinates(props.initialCoordinates)
  }
}

// 팝업 닫기
const closeCropper = () => {
  isCropping.value = false
}

// 저장 처리
const applyCrop = () => {
  const cropper = cropperRef.value
  if (cropper) {
    const result = cropper.getResult()

    if (result?.canvas) {
      croppedUrl.value = result.canvas.toDataURL('image/png')
    }

    if (result?.coordinates) {
      cropCoordinates.value = result.coordinates
    }

    closeCropper()
  }
}

onBeforeUnmount(() => {
})

// 좌표 바뀔 때 자른 이미지 동기화
watch(cropCoordinates, (newValue) => {
  if (newValue) {
    generateCroppedImage(props.url, newValue)
    emit('update:coordinates', newValue)
  }
})

const emit = defineEmits(['update:coordinates'])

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
      ctx.drawImage(
        image,
        coordinates.left,
        coordinates.top,
        coordinates.width,
        coordinates.height,
        0,
        0,
        coordinates.width,
        coordinates.height
      )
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
