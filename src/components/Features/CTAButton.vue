<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  to: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
})

const applyMagnetic = (event) => {
  const el = event.currentTarget
  if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  const rect = el.getBoundingClientRect()
  const x = event.clientX - rect.left - rect.width / 2
  const y = event.clientY - rect.top - rect.height / 2
  el.style.transform = `translate3d(${x * 0.1}px, ${y * 0.16 - 2}px, 0)`
}

const resetMagnetic = (event) => {
  event.currentTarget.style.transform = ''
}
</script>

<template>
  <RouterLink
    class="feature-cta btn-ripple feature-card__reveal feature-card__reveal--cta"
    :to="to"
    @mousemove="applyMagnetic"
    @mouseleave="resetMagnetic"
  >
    {{ label }}
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  </RouterLink>
</template>
