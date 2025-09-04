<!-- AiPhoto.vue -->
<template>
  <div ref="wrapper" class="relative w-full h-full flex items-center justify-center">
    <canvas
      ref="canvas"
      :width="canvasSize.w"
      :height="canvasSize.h"
      class="w-full h-full"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'

const props = defineProps<{ url: string, segmentation: number[] }>()

const wrapper = ref<HTMLDivElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const canvasSize = ref({ w: 0, h: 0 })

let ro: ResizeObserver | null = null

function resizeCanvasToWrapper() {
  if (!wrapper.value) return
  const rect = wrapper.value.getBoundingClientRect()
  // 부모가 aspect-[3/4]라서 rect의 width/height가 이미 3:4를 만족
  const w = Math.max(1, Math.floor(rect.width))
  const h = Math.max(1, Math.floor(rect.height))
  if (w !== canvasSize.value.w || h !== canvasSize.value.h) {
    canvasSize.value = { w, h }
    // 크기가 바뀌면 다시 그리기
    drawImageWithSegmentation()
  }
}

function drawImageWithSegmentation() {
  if (!canvas.value) return
  const ctx = canvas.value.getContext('2d')
  if (!ctx) return

  const canvasWidth = canvas.value.width
  const canvasHeight = canvas.value.height

  const img = new Image()
  img.crossOrigin = 'anonymous'
  img.src = props.url

  img.onload = () => {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight)

    const seg = props.segmentation
    if (!seg || seg.length < 2) {
      // 세그가 없어도 이미지 중앙 맞춤으로 표시
      // (원한다면 여기서 전체 이미지 fit 로직으로 대체 가능)
      const scale = Math.min(canvasWidth / img.width, canvasHeight / img.height)
      const offsetX = (canvasWidth - img.width * scale) / 2
      const offsetY = (canvasHeight - img.height * scale) / 2
      ctx.drawImage(img, 0, 0, img.width, img.height, offsetX, offsetY, img.width * scale, img.height * scale)
      return
    }

    // 세그멘테이션 bbox 계산
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
    for (let i = 0; i < seg.length; i += 2) {
      const x = seg[i]
      const y = seg[i + 1]
      if (x < minX) minX = x
      if (y < minY) minY = y
      if (x > maxX) maxX = x
      if (y > maxY) maxY = y
    }

    const cropWidth = maxX - minX
    const cropHeight = maxY - minY

    // 캔버스(3:4)에 bbox를 "전체 보이도록" 맞춤
    const scale = Math.min(canvasWidth / cropWidth, canvasHeight / cropHeight)
    const offsetX = (canvasWidth - cropWidth * scale) / 2
    const offsetY = (canvasHeight - cropHeight * scale) / 2

    ctx.drawImage(
      img,
      minX, minY, cropWidth, cropHeight,
      offsetX, offsetY, cropWidth * scale, cropHeight * scale
    )

    // 윤곽선 표시(선택)
    ctx.beginPath()
    ctx.strokeStyle = 'red'
    ctx.lineWidth = 6
    ctx.moveTo((seg[0] - minX) * scale + offsetX, (seg[1] - minY) * scale + offsetY)
    for (let i = 2; i < seg.length; i += 2) {
      ctx.lineTo((seg[i] - minX) * scale + offsetX, (seg[i + 1] - minY) * scale + offsetY)
    }
    ctx.closePath()
    ctx.stroke()
  }
}

onMounted(() => {
  // 컨테이너 크기 변화를 따라가며 캔버스 갱신
  ro = new ResizeObserver(resizeCanvasToWrapper)
  if (wrapper.value) ro.observe(wrapper.value)
  // 최초 1회
  resizeCanvasToWrapper()
})

onBeforeUnmount(() => {
  if (ro && wrapper.value) ro.unobserve(wrapper.value)
  ro = null
})

watch(() => props.url, drawImageWithSegmentation)
watch(() => props.segmentation, drawImageWithSegmentation, { deep: true })
</script>
