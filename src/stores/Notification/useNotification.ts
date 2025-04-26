import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from '@/axios'

export const useNotification = defineStore('notificationStore', () => {
  const notificationList = ref([])

  async function fetchNotifications() {
    await axios.get('/api/v1/patients/notifications').then(res => {
      notificationList.value = res.data.notifications
    });

    return notificationList.value
  }

  return {
    notificationList,
    fetchNotifications
  }
})
