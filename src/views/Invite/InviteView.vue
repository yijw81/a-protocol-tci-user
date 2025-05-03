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

const route = useRoute()
const router = useRouter()

onMounted(async () => {
  const code = route.query.code as string
  if (code == null) {
    location.href = '/'
  }

  if (user.value) {
    const institutionId = await acceptInvite(code)
    router.push(ROUTERS.APPLY_TCI+`?institutionId=${institutionId}`)
  } else {
    router.push(ROUTERS.SIGNIN+`?url=${ROUTERS.INVITE_INSTITUTION}&code=${code}`)
  }
})
</script>