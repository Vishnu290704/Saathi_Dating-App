<script setup>
import { RouterLink } from 'vue-router'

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
  <div class="about-content">
    <p class="about-content__label">About Saathi</p>

    <h2 id="about-title" class="about-content__title">
      Connecting Hearts,
      <span class="about-content__title-accent">Building Relationships.</span>
    </h2>

    <p class="about-content__desc">
      Saathi blends thoughtful AI with human intuition to surface people who share your values,
      pace, and quiet ambitions — so chemistry has room to grow into something lasting.
    </p>

    <RouterLink
      class="about-content__cta btn-ripple"
      to="/about"
      @mousemove="applyMagnetic"
      @mouseleave="resetMagnetic"
    >
      Learn More
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </RouterLink>
  </div>
</template>
