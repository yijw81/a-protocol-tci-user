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
  <label class="btn btn-outline text-xs">
    <input
      type="file"
      :name="props.name"
      :id="props.id"
      :accept="props.accept"
      :multiple="props.multiple"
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
      @change="(e) => emit('change', e)"
    />
    <PhotoIcon /> {{ $t('common.selectPhoto') }}
  </label>
</template>
