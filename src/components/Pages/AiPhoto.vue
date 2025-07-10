<template>
  <div class="relative w-full h-full flex items-center justify-center">
    <canvas ref="canvas" :width="canvasWidth" :height="canvasHeight" class="max-w-full h-auto" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

const props = defineProps<{ url: string, segmentation: number[] }>()

const canvas = ref<HTMLCanvasElement | null>(null)
const canvasWidth = 800
const canvasHeight = 800

function drawImageWithSegmentation() {
  if (!canvas.value) return

  const ctx = canvas.value.getContext('2d')
  if (!ctx) return

  const img = new Image()
  img.crossOrigin = 'anonymous'
  img.src = props.url

  img.onload = () => {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight)

    const seg = props.segmentation
    if (seg.length < 2) return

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

    const scale = Math.min(canvasWidth / cropWidth, canvasHeight / cropHeight)
    const offsetX = (canvasWidth - cropWidth * scale) / 2
    const offsetY = (canvasHeight - cropHeight * scale) / 2

    ctx.drawImage(
      img,
      minX, minY, cropWidth, cropHeight,
      offsetX, offsetY, cropWidth * scale, cropHeight * scale
    )

    ctx.beginPath()
    ctx.strokeStyle = 'red'
    ctx.lineWidth = 6 // 더 두껍게 조정

    ctx.moveTo((seg[0] - minX) * scale + offsetX, (seg[1] - minY) * scale + offsetY)
    for (let i = 2; i < seg.length; i += 2) {
      ctx.lineTo((seg[i] - minX) * scale + offsetX, (seg[i + 1] - minY) * scale + offsetY)
    }
    ctx.closePath()
    ctx.stroke()
  }
}

onMounted(drawImageWithSegmentation)
watch(() => props.url, drawImageWithSegmentation)
watch(() => props.segmentation, drawImageWithSegmentation, { deep: true })
</script>

<style scoped>
canvas {
  display: block;
}
</style>
