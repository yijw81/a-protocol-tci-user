<template>
  <p></p>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ROUTERS } from '@/router/paths'

const route = useRoute()
const router = useRouter()

onMounted(() => {
  const {name, phone, birth, ci} = route.query
  const info = {
    name: name,
    phone: phone,
    birth: birth,
    ci: ci
  }

  localStorage.setItem('authInfo', JSON.stringify(info))
  router.push(ROUTERS.SIGNUP_FORM)
})
</script>