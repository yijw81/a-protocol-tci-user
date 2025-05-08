<template>
  <p></p>
</template>

<script lang="ts" setup>
import { useRoute, useRouter } from 'vue-router'
import { onMounted, toRefs } from 'vue'
import { useAuth } from '@/stores/Auth'
import { setCookie, getCookie, removeCookie } from '@/utils/cookieUtils'
import { ROUTERS } from '@/router/paths'
import { usePatient } from '@/stores/Patient/usePatient'

const { user, authState } = toRefs(useAuth())
const { acceptInvite } = usePatient()
const { fetchUser } = useAuth()

const route = useRoute()
const router = useRouter()

onMounted(async () => {
  const code = route.query.code as string
  if (code == null) {
    router.push(ROUTERS.HOME)
  }

  await fetchUser()

  if (user.value) {
    await acceptInvite(code)
    router.push(ROUTERS.HOME)
  } else {
    const encodedUrl = encodeURI(`redirect=${ROUTERS.INVITE_INSTITUTION}?code=${code}`)
    router.push(ROUTERS.SIGNIN+`?${encodedUrl}`)
  }
})
</script>