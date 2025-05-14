<template>
  <MobileLayout :title="$t('selfCheck.title')">
    <TCIAnalysisCard type="before" />
  </MobileLayout>
</template>

<script setup lang="ts">
import { onMounted, toRefs } from 'vue'
import TCIAnalysisCard from '@/components/Pages/Tci/TCIAnalysisCard.vue'
import { useRoute } from 'vue-router'
import MobileLayout from '@/layouts/MobileLayout.vue'

const route = useRoute()

onMounted(async () => {
})
</script>