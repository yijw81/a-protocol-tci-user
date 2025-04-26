import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from '@/axios'

export const useInsuranceDocumentStore = defineStore('insuranceDocumentStore', () => {
  const insuranceDocumentList = ref<any[]>([])

  async function fetchInsuranceDocumentList(id: any) {
    if (Number(id) < 1) {
      return []
    }

    if (insuranceDocumentList.value.length > 0 && insuranceDocumentList.value[0].institutionId == id) {
      return insuranceDocumentList.value
    } else {
      await axios.get(`/api/v1/patients/institutions/${id}/document-types`).then(res => {
        insuranceDocumentList.value = res.data.documentTypes
      });

      return insuranceDocumentList.value
    }
  }

  return {
    insuranceDocumentList,
    fetchInsuranceDocumentList
  }
})
