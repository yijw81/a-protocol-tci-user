import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from '@/axios'
import type { InsuranceClaimInterface } from '@/types/InsuranceClaim'

export const useInsuranceClaimStore = defineStore('insuranceClaimStore', () => {
  const recentClaim = ref<null | InsuranceClaimInterface>(null)
  const insuranceClaims = ref<InsuranceClaimInterface[]>([])
  const selectedClaim = ref<null | InsuranceClaimInterface>(null)

  async function fetchInsuranceClaimList() {
    await axios.get('/api/v1/patients/insurances').then(res => {
      if (res.data.insuranceClaims.length > 0) {
        recentClaim.value = res.data.insuranceClaims[0]
      }

      insuranceClaims.value = res.data.insuranceClaims
    });

    return insuranceClaims.value
  }

  async function fetchInsuranceClaimDetail(id: any) {
    await axios.get(`/api/v1/patients/insurances/${id.toString()}`).then(res => {
      selectedClaim.value = res.data.insuranceClaim
    });
  }

  async function clearInsuranceClaimDetail() {
    selectedClaim.value = null
  }

  async function saveInsuranceClaim(formData: any, oid?: string) {
    if (formData == null || formData == undefined) {
      return
    }

    await axios.post('/api/v1/patients/insurances', {...formData, oid}).then(res => {
      insuranceClaims.value = [res.data.insurance, ...insuranceClaims.value]
    });
  }

  async function cancelInsuranceClaim(id: any) {
    await axios.delete(`/api/v1/patients/insurances/${id.toString()}`).then(res => {
      insuranceClaims.value = insuranceClaims.value.filter((claim) => claim.id !== id)

      if (selectedClaim.value && selectedClaim.value.id === id) {
        selectedClaim.value.status = -1
      }
    });
  }

  async function updatePayments(id: any) {
    await axios.put(`/api/v1/patients/insurances/${id.toString()}/payments`).then(res => {
      if (selectedClaim.value && selectedClaim.value.id === id) {
        selectedClaim.value.needToPayment = false
      }
    });
  }

  return {
    insuranceClaims,
    recentClaim,
    selectedClaim,
    fetchInsuranceClaimList,
    fetchInsuranceClaimDetail,
    clearInsuranceClaimDetail,
    saveInsuranceClaim,
    cancelInsuranceClaim,
    updatePayments
  }
})
