import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from '@/axios'

export const useInsurance = defineStore('insuranceStore', () => {
  const insuranceList = ref([])

  async function fetchInsuranceList() {
    if (insuranceList.value.length > 0) {
      return insuranceList.value
    }

    await axios.get('/api/v1/patients/insurances/companies').then(res => {
      insuranceList.value = res.data.insurances
    });

    return insuranceList.value
  }

  return {
    insuranceList,
    fetchInsuranceList
  }
})
