import { onUnmounted } from 'vue'
import { ref } from 'vue'

export function useTimeoutInterval(callback: () => void, delay: number) {
  const interval = ref<ReturnType<typeof setInterval> | null>(null)

  function startInterval() {
    interval.value = setInterval(() => {
      callback()
    }, delay)
    onUnmounted(() => {
      if (interval.value) {
        clearInterval(interval.value)
      }
    })
  }

  function stopInterval() {
    if (interval.value) {
      clearInterval(interval.value)
    }
  }

  return {
    startInterval,
    stopInterval
  }
}
