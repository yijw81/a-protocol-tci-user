<template>
  <div class="bg-black-04 rounded size-[200px] mx-auto overflow-hidden relative">
<!--    <my-show-photo2-->
<!--      v-if="tciPicture && isAi"-->
<!--      :url="getAiPictureUrl"-->
<!--    />-->
<!--    <my-show-photo-advanced-->
<!--      v-else-if="tciPicture"-->
<!--      :url="getPictureUrl"-->
<!--      :initial-coordinates="tciPicture.coordinates"-->
<!--      :hasCrop="true"-->
<!--      @update:coordinates="coordinates=$event"-->
<!--    />-->

    <AiPhoto :url="getPictureUrl" :segmentation="tciPicture?.aiResult?.segmentation || []" />
    <div
      class="w-full h-full absolute top-[-2px] left-[-1px] grid grid-cols-3 divide-x-2 divide-y-2 divide-white"
    >
      <div
        v-for="idx in 9"
        class="text-white font-bold text-lg flex items-center justify-center"
        :key="idx"
        @click="updateScore(idx)"
      >
        {{ getPoint(idx) }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { TciPictureInterface } from '@/types/TciClinicInterface'
import MyShowPhoto2 from '@/components/Pages/MyShowPhoto2.vue'
import MyShowPhotoAdvanced from '@/components/Pages/MyShowPhotoAdvanced.vue'
import type { Coordinates } from 'vue-advanced-cropper'
import AiPhoto from '@/components/Pages/AiPhoto.vue'

const props = defineProps<{
  isAi?: boolean;
  tciPicture?: TciPictureInterface | null;
}>();

const getPoint = ((point: number) => {
  if (props.tciPicture) {
    if (props.isAi) {
      let score = 0
      if (props.tciPicture.aiResult) {
        score = props.tciPicture.aiResult.scores[point - 1]
      }
      return score
    } else {
      let score = 0
      score = scores.value[point-1]
      return score
    }
  } else {
    return 0
  }
})

const coordinates = ref<Coordinates | null>(null)
const scores = ref([0, 0, 0, 0, 0, 0, 0, 0, 0])
onMounted(() => {
  scores.value = props.tciPicture?.score?.scores || [0, 0, 0, 0, 0, 0, 0, 0, 0]
})

const getPictureUrl = computed(() => {
  if (props.tciPicture) {
    return `https://assets.a-protocol.com/${props.tciPicture.pictureUrl}`
  }
  return ''
})

const getAiPictureUrl = computed(() => {
  if (props.tciPicture) {
    const filename = props.tciPicture.pictureUrl
    const filekeys = filename.split('/')
    const key = filekeys.pop()?.split('.')[0]
    let aiMergedUrl = props.tciPicture.pictureUrl
    if (key) {
      aiMergedUrl = `tci/${filekeys[1]}/ai-merged/${key}.png`
    }

    return `https://assets.a-protocol.com/${aiMergedUrl}`
  }
  return ''
})

const emit = defineEmits(['update:scores', 'update:coordinates'])
function updateScore(idx: number) {
  if (props.isAi) return

  const currentScore = scores.value[idx - 1]
  scores.value[idx - 1] = (currentScore + 1) % 3

  emit('update:scores', scores.value)
}

watch(coordinates, (newCoordinates) => {
  emit('update:coordinates', newCoordinates)
})

</script>