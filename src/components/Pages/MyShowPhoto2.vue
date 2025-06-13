<template>
  <div
    class="relative w-full aspect-square overflow-hidden flex items-center justify-center bg-gray-200 rounded-lg"
  >
    <img :src="url" class="h-full" style="object-position: left top" alt="">
<!--    <svg-->
<!--      class="w-full h-full"-->
<!--      :viewBox="`${boundingBox.x} ${boundingBox.y} ${boundingBox.width} ${boundingBox.height}`"-->
<!--      preserveAspectRatio="xMidYMid meet"-->
<!--    >-->
<!--      &lt;!&ndash; 이미지 전체 but only showing bounding box view &ndash;&gt;-->
<!--      <image-->
<!--        :href="url"-->
<!--        x="0"-->
<!--        y="0"-->
<!--        :width="imageWidth"-->
<!--        :height="imageHeight"-->
<!--        preserveAspectRatio="xMidYMid meet"-->
<!--      />-->
<!--    </svg>-->
  </div>
</template>

<script setup lang="ts">
import { defineProps, ref, computed } from 'vue';

const props = defineProps<{
  url: string;
  polygon?: Record<string, [number, number]>;
}>();

const imageRef = ref<HTMLImageElement | null>(null);
const imageWidth = ref(0);
const imageHeight = ref(0);

const onImageLoad = () => {
  if (imageRef.value) {
    imageWidth.value = imageRef.value.naturalWidth;
    imageHeight.value = imageRef.value.naturalHeight;
    console.log('✅ Image loaded:', imageWidth.value, imageHeight.value);
  }
};

const preloadImage = () => {
  const img = new Image();
  img.onload = () => {
    imageWidth.value = img.naturalWidth;
    imageHeight.value = img.naturalHeight;
    console.log('✅ Preloaded image:', imageWidth.value, imageHeight.value);
  };
  img.src = props.url;
};

preloadImage();

const polygonArray = computed(() => {
  if (!props.polygon) return [];
  return Object.entries(props.polygon)
    .sort(([a], [b]) => parseInt(a) - parseInt(b))
    .map(([, point]) => point);
});

const boundingBox = computed(() => {
  if (polygonArray.value.length === 0) return null;
  const xs = polygonArray.value.map(p => p[0]);
  const ys = polygonArray.value.map(p => p[1]);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const maxX = Math.max(...xs);
  const maxY = Math.max(...ys);
  return {
    x: minX,
    y: minY,
    width: maxX - minX,
    height: maxY - minY,
  };
});
</script>

<style scoped>
svg {
  display: block;
}
</style>
