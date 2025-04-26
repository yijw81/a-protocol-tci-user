import { ROUTERS } from '@/router/paths'
import { useAuth } from '@/stores/Auth'
import { useRouter } from 'vue-router'

export function useAuthenticateUser() {
  const authStore = useAuth()
  const router = useRouter()

  async function loginUser(id, password) {
    let user: any = null
    if (id === 'user1' && password === '123') {
      user = { id: 'user1', name: 'Kai Nguyen' }
    } else {
      throw new Error('Invalid login')
    }

    authStore.setLoginState(user)
    return user
  }
  const logoutUser = async () => {
    authStore.setLogoutState()
    router.replace(ROUTERS.SIGNIN)
  }

  return {
    loginUser,
    logoutUser
  }
}
