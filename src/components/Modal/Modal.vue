<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils'
import { ref, watch, provide } from 'vue'
import CrossIcon from '@/components/Icons/CrossIcon.vue'

interface Props {
  modalTitle?: string
  modalDescription?: string
  isShowCloseButton?: boolean
  headingStyles?: HTMLAttributes['class']
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  isShowCloseButton: true
})

const isOpen = defineModel<boolean>()
const modalRef = ref<HTMLDialogElement | null>(null)
const emit = defineEmits(['close'])

function openModal() {
  isOpen.value = true
  modalRef.value?.show()
}

function closeModal() {
  isOpen.value = false
  modalRef.value?.close()
}

watch(isOpen, (value) => {
  if (value) {
    openModal()
  } else {
    closeModal()
  }
})

provide('Modal', {
  isOpen,
  closeModal
})
</script>
<template>
  <dialog ref="modalRef" class="custom-backdrop modal z-9999" @close="emit('close')">
    <div
      :class="
        cn('modal-box px-6 pb-8 pt-0 bg-white rounded border-sub_blue03 max-w-none', props.class)
      "
    >
      <div
        :class="
          cn('flex justify-between items-center sticky top-0 bg-white pt-8 z-10', {
            'justify-center': !props.isShowCloseButton
          })
        "
      >
        <div class="flex-1 flex justify-center items-center">
          <span
            :class="cn('font-semibold text-[#64748B] text-xl leading-[1.2]', headingStyles)"
            v-if="props.modalTitle"
            >{{ props.modalTitle }}</span
          >
        </div>
        <button class="border-none" @click="closeModal" v-if="props.isShowCloseButton">
          <CrossIcon />
        </button>
      </div>
      <p class="text-base text-gray02 leading-normal mt-4" v-if="props.modalDescription">
        {{ props.modalDescription }}
      </p>
      <div>
        <slot></slot>
      </div>
    </div>
  </dialog>
</template>

<style lang="postcss" scoped>
.custom-backdrop {
  background: #000000cc;
}
</style>
