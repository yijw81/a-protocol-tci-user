import { defineStore } from 'pinia'
import { type Ref, ref } from 'vue'
import axios from '@/axios'
import type { TciClinicInterface } from '@/types/TciClinicInterface'

export const useTci= defineStore('tciStore', () => {
  const tciClinics: Ref<TciClinicInterface[]> = ref([])
  const tciClinic: Ref<TciClinicInterface | null> = ref(null)
  const selectedTciClinic: Ref<TciClinicInterface | null> = ref(null)
  const searchedTciClinics: Ref<TciClinicInterface[]> = ref([])

  const readyStatusCount: Ref<number> = ref(0)
  const pendingStatusCount: Ref<number> = ref(0)
  const completeStatusCount: Ref<number> = ref(0)

  async function fetchSearchedTciClinics(startAt: any, endAt: any) {
    await axios.get(`/api/v1/institutions/tcis?startAt=${startAt}&endAt=${endAt}`).then(res => {
      searchedTciClinics.value = res.data.clinics

      readyStatusCount.value = res.data.clinics.filter((c: TciClinicInterface) => c.status === 0).length
      pendingStatusCount.value = res.data.clinics.filter((c: TciClinicInterface) => c.status === 1).length
      completeStatusCount.value = res.data.clinics.filter((c: TciClinicInterface) => c.status === 2).length
    })
  }

  async function getTciClinics(patientInstitutionId: number) {
    await axios.get(`/api/v1/institutions/tcis/patients/${patientInstitutionId}`).then(res => {
      tciClinics.value = res.data.clinics
    })
  }

  async function getSelectedTciClinic(tciClinicId: any) {
    await axios.get(`/api/v1/institutions/tcis/${tciClinicId}`).then(res => {
      selectedTciClinic.value = res.data.clinic
    })
  }

  async function createTci(params: any) {
    let clinicId = null
    await axios.post(`/api/v1/institutions/tcis`, params).then(res => {
      clinicId = res.data.clinic.id
    })
    return clinicId
  }

  async function generateAiReport(filename: string) {
    await axios.post(`/api/v1/institutions/tcis/generate`, {filename}).then(res => {
    })
  }

  async function updateTciClinicStatus(tciClinicId: number, status: number) {
    await axios.put(`/api/v1/institutions/tcis/${tciClinicId}`, {status}).then(res => {
      const c = searchedTciClinics.value.find(( c: TciClinicInterface ) => c.id === tciClinicId)
      if (c) {
        c.status = status

        readyStatusCount.value = searchedTciClinics.value.filter((c: TciClinicInterface) => c.status === 0).length
        pendingStatusCount.value = searchedTciClinics.value.filter((c: TciClinicInterface) => c.status === 1).length
        completeStatusCount.value = searchedTciClinics.value.filter((c: TciClinicInterface) => c.status === 2).length
      }
    })
  }

  async function updateTciPicture(tciId: number, imageKey: any) {
    if (imageKey == null) {
      return
    }

    await axios.post(`/api/v1/institutions/tcis/${tciId}/pictures`, {url: imageKey}).then(res => {
    })
  }

  async function updateTciAttributes(tciClinicId: number, tciId: number, params: any) {
    await axios.put(`/api/v1/institutions/tcis/${tciClinicId}/tci/${tciId}`, params).then(res => {
      tciClinic.value = res.data.clinic
    })
  }

  function setTciClinic(tci: TciClinicInterface) {
    tciClinic.value = tci
  }

  async function getMYAllTciClinics( startAt: any, endAt: any) {
    let url = `/api/v1/patients/tcis`
    if (startAt != null && endAt != null) {
      url += `?startAt=${startAt}&endAt=${endAt}`
    }

    await axios.get(url).then(res => {
      tciClinics.value = res.data.clinics
    })
  }

  async function createTciClinic(params: any) {
    let clinicId = null
    await axios.post(`/api/v1/patients/tcis`, params).then(res => {
      clinicId = res.data.clinic.id
    })
    return clinicId
  }

  return {
    searchedTciClinics,
    readyStatusCount,
    pendingStatusCount,
    completeStatusCount,
    tciClinics,
    tciClinic,
    getSelectedTciClinic,
    fetchSearchedTciClinics,
    getTciClinics,
    generateAiReport,
    createTci,
    updateTciClinicStatus,
    updateTciPicture,
    updateTciAttributes,
    setTciClinic,
    selectedTciClinic,
    getMYAllTciClinics,
    createTciClinic
  }
})
