<script lang="ts" setup>
import { defineProps, defineEmits, ref, withDefaults } from 'vue'
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'
import AttachmentIcon from '@/components/Icons/AttachmentIcon.vue'

interface Props {
  name?: string
  id?: string
  accept?: string
  disabled?: boolean
  class?: HTMLAttributes['class']
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  name: '',
  id: '',
  disabled: false
})

const attachedFileName = ref<string | null>(null)

function handleChange(e: Event) {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    attachedFileName.value = file.name
  }

  emit('change', e)
}

const emit = defineEmits(['change'])
</script>

<template>
  <label
    class="py-2.5 px-3 rounded-[4px] bg-white text-sm flex items-center justify-between cursor-pointer"
  >
    <input
      type="file"
      :name="props.name"
      :id="props.id"
      :accept="props.accept"
      :disabled="props.disabled"
      :class="
        cn(
          'hidden',
          {
            'cursor-not-allowed': props.disabled
          },
          props.class
        )
      "
      @change="handleChange"
    />
    <span
      v-if="props.placeholder && !attachedFileName"
      class="text-green-03 text-sm leading-normal"
      >{{ props.placeholder }}</span
    >
    <span
      v-if="attachedFileName"
      class="text-black-11 text-sm leading-normal w-[80%] overflow-hidden text-nowrap text-ellipsis"
      >{{ attachedFileName }}</span
    >
    <AttachmentIcon />
  </label>
</template>
