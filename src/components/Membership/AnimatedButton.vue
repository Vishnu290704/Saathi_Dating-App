<script setup>
defineProps({
  label: { type: String, default: 'Get Started' },
  variant: { type: String, default: 'solid' },
})

const emit = defineEmits(['click'])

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

const onClick = (event) => {
  emit('click', event)
}
</script>

<template>
  <button
    type="button"
    class="animated-btn btn-ripple"
    :class="variant === 'light' ? 'animated-btn--light' : 'animated-btn--solid'"
    @click="onClick"
    @mousemove="applyMagnetic"
    @mouseleave="resetMagnetic"
  >
    <span class="animated-btn__shimmer" aria-hidden="true" />
    {{ label }}
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  </button>
</template>
