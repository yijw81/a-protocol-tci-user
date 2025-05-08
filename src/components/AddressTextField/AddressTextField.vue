<script setup lang="ts">
import { toRefs, useId } from 'vue'
import { useField } from 'vee-validate'
import { cn } from '@/utils'
import { Input } from '@/components/ui/input'
import type { HTMLAttributes } from 'vue'
import { useI18n } from 'vue-i18n'

interface Props {
  placeholder?: string
  type?: string
  label?: string
  name?: string
  disabled?: boolean
  class?: HTMLAttributes['class']
  labelStyles?: HTMLAttributes['class']
  inputStyles?: HTMLAttributes['class']
  modelValue?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '',
  label: '',
  type: 'text',
  name: ''
})

const emit = defineEmits(['updateZipcode'])
const { t } = useI18n()
const { name } = toRefs(props)
const id = useId()
const { value, errorMessage, handleChange } = useField<string>(
  name.value ? name.value : (id as string),
  undefined,
  {
    syncVModel: true
  }
)

const handleClickSearch = async () => {
  // @ts-ignore
  await new daum.Postcode({
    oncomplete: function (data: any) {
      const address = data.roadAddress
      emit('updateZipcode', data.zonecode)
      handleChange(address, true)
    }
  }).open()
}
</script>

<template>
  <div :class="cn('flex-1', props.class)">
    <label
      v-if="props.label.length"
      :class="cn('mb-1 block text-sm leading-normal font-normal text-black-08', props.labelStyles)"
    >
      {{ props.label }}
    </label>
    <div class="flex flex-1 flex-col gap-1 w-full">
      <div class="flex gap-2 flex-1 items-center w-full">
        <Input
          @click="handleClickSearch"
          :type="props.type"
          :placeholder="props.placeholder"
          v-model="value"
          :disabled="props.disabled"
          :readonly=true
          :class="
            cn(
              'placeholder:text-green-03 w-full rounded flex-1 border-black-04 text-black-08 text-sm bg-whiter py-2.5 px-3 font-normal outline-none transition disabled:cursor-default disabled:bg-black-02',
              {
                'border-sub_red': errorMessage
              },
              props.inputStyles
            )
          "
        />
        <button type="button" class="btn btn-primary text-xs" @click="handleClickSearch">
          {{ t('common.search') }}
        </button>
      </div>
      <p v-if="errorMessage" class="text-xs leading-normal text-sub_red">{{ errorMessage }}</p>
    </div>
  </div>
</template>
