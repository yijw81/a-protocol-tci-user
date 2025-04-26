<script setup lang="ts">
import { useField } from 'vee-validate'
import { useId, toRefs } from 'vue'

interface Props {
  min?: number
  max?: number
  name?: string
  modelValue?: number
}

const props = withDefaults(defineProps<Props>(), {
  name: '',
  min: 1,
  max: Infinity
})

const increment = () => {
  if (value.value < props.max) {
    value.value++
  }
}

const decrement = () => {
  if (value.value > props.min) {
    value.value--
  }
}

const { name } = toRefs(props)
const id = useId()
const { value } = useField<number>(name.value ? name.value : (id as string), undefined, {
  syncVModel: true
})
</script>

<template>
  <div class="flex items-center gap-2 justify-center">
    <button @click="decrement">
      <span class="select-none">-</span>
    </button>
    <input
      v-model.number="value"
      type="number"
      class="w-[78px] rounded border border-sub_blue03 bg-white py-1 text-center focus:outline-none text-base leading-normal text-sub_blue04"
      min="0"
    />
    <button @click="increment">
      <span class="select-none">+</span>
    </button>
  </div>
</template>

<style scoped>
/* Hide the increment and decrement buttons on inputs of type number */
/* Chrome, Safari, Edge, Opera */
input[type='number']::-webkit-inner-spin-button,
input[type='number']::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* Firefox */
input[type='number'] {
  -moz-appearance: textfield;
}

/* Microsoft Edge and IE */
input[type='number']::-ms-clear,
input[type='number']::-ms-reveal {
  display: none;
}
</style>
