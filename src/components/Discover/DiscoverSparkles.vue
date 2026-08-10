<script setup>
const sparkles = [
  { top: '18%', left: '24%', size: 9, delay: '0s', duration: '3.8s' },
  { top: '52%', left: '78%', size: 8, delay: '1.4s', duration: '4s' },
  { top: '70%', left: '42%', size: 7, delay: '2.2s', duration: '3.5s' },
]
</script>

<template>
  <div class="discover-sparkles" aria-hidden="true">
    <span
      v-for="(s, i) in sparkles"
      :key="i"
      class="discover-sparkles__item"
      :style="{
        top: s.top,
        left: s.left,
        width: `${s.size}px`,
        height: `${s.size}px`,
        animationDelay: s.delay,
        animationDuration: s.duration,
      }"
    >
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l1.4 4.2L18 7.6l-4.6 1.4L12 13l-1.4-4L6 7.6l4.6-1.4L12 2z" />
      </svg>
    </span>
  </div>
</template>

<style scoped>
.discover-sparkles {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.discover-sparkles__item {
  position: absolute;
  color: rgba(255, 92, 138, 0.4);
  animation: sparkle-pulse 4s ease-in-out infinite;
  will-change: transform, opacity;
}

.discover-sparkles__item svg {
  width: 100%;
  height: 100%;
}
</style>
