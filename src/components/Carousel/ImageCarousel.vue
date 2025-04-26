<script setup lang="ts">
import { ref } from 'vue'

defineProps({
  images: Array<any>
})

const currentIndex = ref(0)
const carousel = ref(null)
function handleScroll(event: any) {
  currentIndex.value = Math.ceil(event.target.scrollLeft / event.target.clientWidth)
}

function scrollToIndex(index: number) {
  //@ts-ignore
  carousel.value?.scrollTo({
    //@ts-ignore
    left: carousel.value.clientWidth * index,
    behaviour: 'smooth'
  })
}
</script>

<template>
  <div class="relative w-full">
    <div class="carousel rounded-box h-full" @scroll="handleScroll" ref="carousel">
      <div class="carousel-item w-full" v-for="(item, index) in images" :key="index">
        <img :src="item" class="w-full object-cover" alt="carousel item" />
      </div>
    </div>
    <div
      class="absolute z-10 bottom-[48px] flex items-center gap-2.5 left-0 right-0 justify-center"
    >
      <button
        v-for="(_, index) in images"
        :key="index"
        @click="() => scrollToIndex(index)"
        :class="`w-[30px] h-[6px] rounded-2xl ${
          index === currentIndex ? 'bg-white' : 'bg-[#FFFFFF59]'
        }`"
      />
    </div>
  </div>
</template>

<style scoped></style>
