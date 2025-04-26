<template>
  <p>결제창이 닫혔습니다. 창이 곧 닫힙니다...</p>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  // 메인 창에 메시지 전달
  window.opener?.postMessage({ type: 'paymentClosed' }, '*');
  // 이 창 닫기
  window.close();
})
</script>
