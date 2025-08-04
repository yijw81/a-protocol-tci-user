import { defineStore } from 'pinia'
import { ref } from 'vue'
import { AuthState } from './type'
import axios from '@/axios'

export const useAuth = defineStore('authStore', () => {
  const authState = ref(AuthState.INITIALIZING)
  const user: any = ref(null)

  function setLogoutState() {
    authState.value = AuthState.LOGGED_OUT
    user.value = null
  }

  function setLoginState(userInfo: any) {
    authState.value = AuthState.AUTHENTICATED
    user.value = userInfo
  }

  async function login(loginUserId: any, password: any) {
    const formData = {
      loginUserId: loginUserId,
      password: password
    }

    await axios.post('/api/v1/patients/auth/login', formData).then(res => {
      user.value = res.data.patient
      authState.value = AuthState.AUTHENTICATED
    });

    return user.value;
  }

  async function signup(formData: any, verifyInfo: any) {
    formData = {
      ...formData,
      ...verifyInfo
    }
    await axios.post('/api/v1/patients/auth/signup', formData).then(res => {
      user.value = res.data.patient
      authState.value = AuthState.AUTHENTICATED
    });

    return user.value;
  }

  async function fetchUser() {
    await axios.get('/api/v1/patients/me').then(res => {
      user.value = res.data.patient
      authState.value = AuthState.AUTHENTICATED
    }).catch(e => {
    });

    return user.value
  }

  return {
    authState,
    user,
    setLoginState,
    setLogoutState,
    login,
    signup,
    fetchUser
  }
})
