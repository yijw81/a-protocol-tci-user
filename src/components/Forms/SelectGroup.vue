<script setup lang="ts">
import { ref } from 'vue'

defineProps({
  label: String,
  placeholder: String,
  options: Array<{
    value: string
    label: string
  }>
})

const selectedOption = ref<string>('')
const isOptionSelected = ref<boolean>(false)

const changeTextColor = () => {
  isOptionSelected.value = true
}
</script>

<template>
  <div class="flex-1">
    <label class="mb-3 block text-gray03 text-sm leading-normal" v-if="label">{{ label }} </label>

    <div class="relative z-20 bg-transparent">
      <select
        v-model="selectedOption"
        class="relative z-20 w-full appearance-none rounded border border-sub_blue03 bg-transparent py-[13px] px-[22px] outline-none transition focus:border-main active:border-main"
        :class="{ 'text-gray03 text-base leading-normal ': isOptionSelected }"
        @change="changeTextColor"
      >
        <option value="" disabled selected>{{ placeholder }}</option>
        <option
          v-for="op in options"
          :key="op.value"
          :value="op.value"
          class="bg-white py-3 text-gray03 text-base leading-normal first:rounded-t last:rounded-b border-sub_blue03"
          :is="'div'"
        >
          {{ op.label }}
        </option>
      </select>

      <span class="absolute top-1/2 right-4 z-30 -translate-y-1/2">
        <svg
          width="18"
          height="19"
          viewBox="0 0 18 19"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.00215 13.3248C8.8334 13.3248 8.69277 13.2685 8.55215 13.156L2.0834 6.79978C1.83027 6.54666 1.83027 6.15291 2.0834 5.89978C2.33652 5.64666 2.73027 5.64666 2.9834 5.89978L9.00215 11.7779L15.0209 5.84353C15.274 5.59041 15.6678 5.59041 15.9209 5.84353C16.174 6.09666 16.174 6.49041 15.9209 6.74353L9.45215 13.0998C9.31152 13.2404 9.1709 13.3248 9.00215 13.3248Z"
            fill="#64748B"
          />
        </svg>
      </span>
    </div>
  </div>
</template>
