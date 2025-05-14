<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'
import PhotoIcon from '@/components/Icons/PhotoIcon.vue'

interface Props {
  name?: string
  id?: string
  accept?: string
  multiple?: boolean
  disabled?: boolean
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  name: '',
  id: '',
  accept: 'image/*',
  multiple: false,
  disabled: false
})

const emit = defineEmits(['change'])
</script>

<template>
  <label class="btn btn-outline text-xs relative overflow-hidden">
    <input
      type="file"
      :name="props.name"
      :id="props.id"
      :accept="props.accept"
      :multiple="props.multiple"
      :disabled="props.disabled"
      class="absolute inset-0 opacity-0 cursor-pointer"
      capture="environment"
      @change="(e) => emit('change', e)"
    />
    <PhotoIcon /> {{ $t('common.selectPhoto') }}
  </label>
</template>
