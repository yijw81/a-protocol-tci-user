<template>
  <div class="relative w-full aspect-square overflow-hidden flex items-center justify-center bg-gray-200 rounded-lg">
    <img
      :src="croppedUrl || url"
      alt="Image"
      class="object-cover w-full h-full cursor-pointer"
      @click="openCropper"
    />
  </div>

  <div
    v-if="isCropping"
    class="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[9999]"
  >
    <div class="bg-white p-6 rounded-lg w-full max-w-lg space-y-4">
      <p class="text-lg font-semibold text-gray-800">이미지 자르기</p>

      <div class="w-full h-[400px] overflow-hidden rounded border">
        <img ref="cropperImg" @load="initializeCropper" :src="url" class="max-h-full block mx-auto" />
      </div>

      <div class="flex justify-end gap-2 pt-2">
        <button @click="closeCropper" class="px-4 py-2 bg-gray-300 rounded">취소</button>
        <button @click="applyCrop" class="px-4 py-2 bg-blue-600 text-white rounded">저장</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, onUnmounted, defineProps } from 'vue'
import Cropper from 'cropperjs'
import 'cropperjs/dist/cropper.css'

const props = defineProps<{
  url: string
  openCrop?: boolean
}>()

const isCropping = ref(false)
const croppedUrl = ref<string | null>(null)
const cropper = ref<Cropper | null>(null)
const cropperImg = ref<HTMLImageElement | null>(null)

const openCropper = () => {
  isCropping.value = true
}

const closeCropper = () => {
  if (cropper.value) {
    cropper.value.destroy()
    cropper.value = null
  }
  isCropping.value = false
}

const applyCrop = () => {
  if (cropper.value) {
    const canvas = cropper.value.getCroppedCanvas()
    if (canvas) {
      croppedUrl.value = canvas.toDataURL('image/png')
    }
    closeCropper()
  }
}

const initializeCropper = () => {
  if (cropper.value) cropper.value.destroy()
  cropper.value = new Cropper(cropperImg.value!, {
    aspectRatio: 1,
    viewMode: 1,
    autoCropArea: 1,
  })
}

onMounted(() => {
  if (props.openCrop) openCropper()
})

watch(isCropping, (newVal) => {
  if (newVal && cropperImg.value) {
    cropper.value = new Cropper(cropperImg.value, {
      aspectRatio: 1,
      viewMode: 1,
      autoCropArea: 1,
    })
  }
})

onUnmounted(() => {
  if (cropper.value) {
    cropper.value.destroy()
  }
})
</script>

<style scoped>
.cropper-container {
  max-width: 100%;
}
</style>
