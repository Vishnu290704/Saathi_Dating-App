<script setup>
import { ref, watch } from 'vue'
import ImageViewer from '@/components/Image/ImageViewer.vue'

const props = defineProps({
  photos: { type: Array, default: () => [] },
  active: { type: Number, default: 0 },
})

const emit = defineEmits(['select'])

const viewerOpen = ref(false)
const viewerIndex = ref(0)

const openViewer = (index) => {
  viewerIndex.value = index
  viewerOpen.value = true
}

const onSelect = (index) => {
  emit('select', index)
  openViewer(index)
}

watch(() => props.active, (v) => {
  viewerIndex.value = v
})
</script>

<template>
  <div class="gallery-strip">
    <button
      v-for="(photo, i) in photos.slice(0, 6)"
      :key="i"
      type="button"
      class="gallery-strip__thumb"
      :class="{ 'is-active': i === active }"
      :aria-label="`Photo ${i + 1}`"
      @click="onSelect(i)"
    >
      <img :src="photo" alt="" loading="lazy" decoding="async" />
    </button>

    <ImageViewer
      v-model:open="viewerOpen"
      :photos="photos.slice(0, 6)"
      :start-index="viewerIndex"
    />
  </div>
</template>
