<script lang="ts" setup>

defineProps({
  label: String,
  name: String,
  id: String,
  customClasses: String,
  checked: Boolean
})

const emit = defineEmits<{
  (e: 'change', value: boolean): void;
}>();

const onChange = (event) => {
  emit('change', event.target.checked);
}

</script>

<template>
  <div :class="`flex items-center ${customClasses} gap-2`">
    <input
        type="radio"
        :name="name"
        :id="id"
        :checked="checked"
        @change="onChange"
        class="w-full rounded border-[1.5px] text-black border-stroke bg-transparent py-3 px-5 font-normal outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:text-white dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
    />
    <label :for="id" class="block text-black dark:text-white whitespace-nowrap">
      {{ label }}
    </label>
  </div>
</template>
