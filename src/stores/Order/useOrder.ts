import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from '@/axios'

export const useOrder = defineStore('orderStore', () => {

  async function createOrder(documentIds: number[], oid: string) {
    await axios.post(`/api/v1/patients/orders`, { documentIds, oid }).then(res => {
    })
  }

  return {
    createOrder
  }
})
