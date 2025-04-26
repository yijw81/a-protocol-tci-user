<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps(['items', 'page'])
const items = ref(props.items)

const route = useRoute()
</script>

<template>
  <ul class="mt-2 flex flex-col gap-y-2 pl-7">
    <template v-for="(childItem, index) in items" :key="index">
      <li>
        <router-link
          :to="childItem.route"
          class="group relative flex items-center gap-2.5 rounded-md px-4 py-1 font-base leading-normal text-gray02 duration-300 ease-in-out hover:text-white"
          :class="{
            '!text-white': route.path === childItem.route
          }"
        >
          {{ $t(childItem.label) }}
        </router-link>
      </li>
    </template>
  </ul>
</template>
