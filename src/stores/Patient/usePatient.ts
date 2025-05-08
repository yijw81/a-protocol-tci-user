import { defineStore } from 'pinia'
import axios from '@/axios'

export const usePatient = defineStore('patientStore', () => {

  async function acceptInvite(code: string) {
    let institutionId = null
    await axios.post(`/api/v1/patients/accept-invite`, { code }).then(res => {
      institutionId = res.data.institutionId
    }).catch(e => {
    })

    return institutionId
  }

  return {
    acceptInvite
  }
})
