<script setup>
import { ref, watch, onMounted, onUnmounted, computed } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  photos: { type: Array, default: () => [] },
  startIndex: { type: Number, default: 0 },
})

const emit = defineEmits(['update:open', 'update:startIndex'])

const index = ref(0)
const scale = ref(1)

const current = computed(() => props.photos[index.value] ?? '')

watch(() => props.open, (v) => {
  if (v) {
    index.value = props.startIndex
    scale.value = 1
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

const close = () => emit('update:open', false)

const onBackdrop = (e) => {
  if (e.target === e.currentTarget) close()
}

const prev = () => {
  if (index.value > 0) index.value -= 1
}

const next = () => {
  if (index.value < props.photos.length - 1) index.value += 1
}

const onKey = (e) => {
  if (!props.open) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowLeft') prev()
  if (e.key === 'ArrowRight') next()
}

onMounted(() => {
  document.addEventListener('keydown', onKey, { passive: true })
})

onUnmounted(() => {
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="viewer">
      <div
        v-if="open"
        class="image-viewer"
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
        @click="onBackdrop"
      >
        <div class="image-viewer__backdrop" aria-hidden="true" />
        <button type="button" class="image-viewer__close" aria-label="Close" @click="close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>
        <p class="image-viewer__counter">{{ index + 1 }} / {{ photos.length }}</p>
        <div
          class="image-viewer__stage"
          :style="{ transform: `scale3d(${scale}, ${scale}, 1)` }"
        >
          <img
            :key="current"
            class="image-viewer__img"
            :src="current"
            alt=""
            decoding="async"
          />
        </div>
        <button type="button" class="image-viewer__zone image-viewer__zone--left" aria-label="Previous" @click.stop="prev" />
        <button type="button" class="image-viewer__zone image-viewer__zone--right" aria-label="Next" @click.stop="next" />
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.image-viewer {
  position: fixed;
  inset: 0;
  z-index: calc(var(--z-nav) + 50);
  display: grid;
  place-items: center;
  padding: 2rem;
}

.image-viewer__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(26, 18, 24, 0.72);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.image-viewer__close {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  z-index: 3;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.35);
  color: white;
  display: grid;
  place-items: center;
  transition: transform var(--duration-base) var(--ease-out);
}

.image-viewer__close:hover {
  transform: scale3d(1.08, 1.08, 1);
}

.image-viewer__close svg {
  width: 1.1rem;
  height: 1.1rem;
}

.image-viewer__counter {
  position: absolute;
  top: 1.35rem;
  left: 50%;
  transform: translate3d(-50%, 0, 0);
  z-index: 3;
  color: white;
  font-size: var(--text-sm);
  font-weight: 600;
}

.image-viewer__stage {
  position: relative;
  z-index: 2;
  max-width: min(92vw, 720px);
  max-height: 85vh;
  transition: transform 0.35s var(--ease-out);
  will-change: transform;
}

.image-viewer__img {
  max-width: 100%;
  max-height: 85vh;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: var(--radius-lg);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
  animation: viewer-zoom-in 0.35s var(--ease-out);
}

.image-viewer__zone {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 50%;
  z-index: 2;
  background: transparent;
  border: none;
  cursor: pointer;
}

.image-viewer__zone--left {
  left: 0;
}

.image-viewer__zone--right {
  right: 0;
}

.viewer-enter-active .image-viewer__stage {
  animation: viewer-zoom-in 0.35s var(--ease-out);
}

.viewer-leave-active {
  transition: opacity 0.25s var(--ease-out);
}

.viewer-leave-to {
  opacity: 0;
}

@keyframes viewer-zoom-in {
  from {
    opacity: 0;
    transform: scale3d(0.92, 0.92, 1);
  }
  to {
    opacity: 1;
    transform: scale3d(1, 1, 1);
  }
}
</style>
