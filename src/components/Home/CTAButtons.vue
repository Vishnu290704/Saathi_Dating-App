<script setup>
import { RouterLink } from 'vue-router'

const applyMagnetic = (event) => {
  const el = event.currentTarget
  if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  const rect = el.getBoundingClientRect()
  const x = event.clientX - rect.left - rect.width / 2
  const y = event.clientY - rect.top - rect.height / 2
  el.style.transform = `translate3d(${x * 0.12}px, ${y * 0.18 - 2}px, 0)`
}

const resetMagnetic = (event) => {
  event.currentTarget.style.transform = ''
}
</script>

<template>
  <div class="cta-buttons">
    <RouterLink
      class="cta-buttons__primary btn-ripple"
      to="/signup"
      @mousemove="applyMagnetic"
      @mouseleave="resetMagnetic"
    >
      Find Your Matches
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2l1.2 3.6L17 7l-3.8 1.4L12 12l-1.2-3.6L7 7l3.8-1.4L12 2zm7 9l.7 2.1L22 14l-2.3.8L19 17l-.7-2.2L16 14l2.3-.9L19 11zM5 14l.8 2.4L8 17.5l-2.2.8L5 21l-.8-2.7L2 17.5l2.2-.9L5 14z"
          fill="currentColor"
        />
      </svg>
    </RouterLink>

    <RouterLink
      class="cta-buttons__secondary btn-ripple"
      to="/membership"
      @mousemove="applyMagnetic"
      @mouseleave="resetMagnetic"
    >
      <span class="cta-buttons__play" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm2.7-2h8.6l.9-5.4-2.1 2.2L12 8l-3.1 2.8-2.1-2.2L7.7 14z" />
        </svg>
      </span>
      Membership
    </RouterLink>
  </div>
</template>
