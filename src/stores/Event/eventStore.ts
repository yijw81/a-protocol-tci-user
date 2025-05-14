import {defineStore} from 'pinia'
import {ref} from 'vue'

export const eventStore = defineStore('_eventStore', () => {
  const openCropper = ref(false)

  return {
    openCropper,
  }
})