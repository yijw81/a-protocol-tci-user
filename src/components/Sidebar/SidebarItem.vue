<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import SidebarDropdown from './SidebarDropdown.vue'
import { ref } from 'vue'

const props = defineProps(['item', 'index'])
const route = useRoute()
const router = useRouter()

const isSelected = ref(
  route.path === props.item.route ||
    (props.item.children ? props.item.children.some((child) => route.path === child.route) : false)
)

const handleItemClick = () => {
  if (props.item.children && !isSelected.value) {
    router.push(props.item.children[0].route)
  }
}
</script>

<template>
  <li>
    <router-link
      :to="item.route"
      class="group relative flex items-center justify-between gap-2.5 rounded-[3px] py-2 px-4 font-normal text-base leading-normal text-gray02 duration-300 ease-in-out hover:bg-main"
      @click.prevent="handleItemClick"
      :class="{
        'bg-main text-white ': isSelected
      }"
    >
      <div class="flex items-center gap-2.5">
        <span v-html="item.icon"></span>

        {{ $t(item.label) }}
      </div>

      <svg
        v-if="item.children"
        class="fill-current"
        :class="{ 'rotate-180': isSelected }"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M4.41107 6.9107C4.73651 6.58527 5.26414 6.58527 5.58958 6.9107L10.0003 11.3214L14.4111 6.91071C14.7365 6.58527 15.2641 6.58527 15.5896 6.91071C15.915 7.23614 15.915 7.76378 15.5896 8.08922L10.5896 13.0892C10.2641 13.4147 9.73651 13.4147 9.41107 13.0892L4.41107 8.08922C4.08563 7.76378 4.08563 7.23614 4.41107 6.9107Z"
          fill=""
        />
      </svg>
    </router-link>

    <!-- Dropdown Menu Start -->
    <div class="translate transform overflow-hidden" v-show="isSelected">
      <SidebarDropdown v-if="item.children" :items="item.children" :page="item.label" />
      <!-- Dropdown Menu End -->
    </div>
  </li>
</template>
