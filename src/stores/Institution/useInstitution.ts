import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from '@/axios'

export const useInstitution = defineStore('institutionStore', () => {
  const institutionList = ref([])
  const query = ref('')

  async function fetchInstitutionList(q) {
    if (query.value == q) {
      return institutionList.value
    }

    query.value = q
    await axios.get('/api/v1/patients/institutions', { params: { q: q } }).then(res => {
      institutionList.value = res.data.institutions
    });

    return institutionList.value
  }

  return {
    institutionList,
    fetchInstitutionList
  }
})
