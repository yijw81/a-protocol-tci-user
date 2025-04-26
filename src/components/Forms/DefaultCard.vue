<script setup lang="ts">
const props = defineProps(['title', 'icon'])
</script>

<template>
  <div
    class="flex flex-col gap-5 xl:gap-8 border border-stroke bg-white px-10 py-8 rounded-[6px] 2xl:py-[56px] 2xl:px-[64px]"
  >
    <h3 class="font-medium flex items-center gap-4 text-black text-[23px] dark:text-white">
      <img
        class="w-[30px] h-[30px]"
        alt="icon"
        v-if="!!props.icon"
        :src="`/icons/${props.icon}.svg`"
      />{{ props.title }}
    </h3>
    <slot></slot>
  </div>
</template>
