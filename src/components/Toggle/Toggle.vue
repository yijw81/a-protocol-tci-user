<script setup lang="ts">
import { useId, toRefs, ref, watch } from 'vue'
import { useField } from 'vee-validate'

interface Props {
  name?: string
  checkedValue?: any
  uncheckedValue?: any
  label?: string
  modelValue?: any
  checkSymbol?: string
  uncheckSymbol?: string
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  checkedValue: true,
  uncheckedValue: false
})

const emit = defineEmits(['onChange'])

const id = useId()
const { name } = toRefs(props)
const { checked, handleChange } = useField(name.value ? name.value : (id as string), undefined, {
  type: 'checkbox',
  checkedValue: props.checkedValue,
  uncheckedValue: props.uncheckedValue,
  syncVModel: true
})

watch(
  () => checked?.value,
  (newVal) => {
    if (newVal) {
      emit('onChange', props.checkedValue)
    } else {
      emit('onChange', props.uncheckedValue)
    }
  }
)
</script>

<template>
  <div>
    <label :for="id" class="flex cursor-pointer select-none items-center">
      <div class="relative">
        <input
          type="checkbox"
          :id="id"
          class="sr-only"
          :value="checkedValue"
          :checked="checked"
          @change="handleChange"
        />
        <div
          :class="checked && '!bg-main'"
          class="block h-6 w-[49px] rounded-full bg-sub_blue04"
        ></div>
        <div
          :class="checked && '!right-0.5 !translate-x-[125%]'"
          class="absolute left-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-white transition"
        ></div>
        <span
          v-show="checked"
          v-if="props.checkSymbol"
          class="font-semibold text-[#FFFFFFCC] text-[0.6875rem] leading-normal absolute left-2 top-1 tracking-[-0.011em]"
          >{{ props.checkSymbol }}</span
        >
        <span
          v-show="!checked"
          v-if="props.uncheckSymbol"
          class="font-semibold text-[#FFFFFFCC] text-[0.6875rem] leading-normal absolute right-2 top-1 tracking-[-0.011em]"
          >{{ props.uncheckSymbol }}</span
        >
      </div>
    </label>
  </div>
</template>
