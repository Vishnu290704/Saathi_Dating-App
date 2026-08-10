<script setup>
const particles = [
  { top: '12%', left: '18%', size: 4, delay: '0s', duration: '14s' },
  { top: '45%', left: '82%', size: 3, delay: '1.5s', duration: '12s' },
  { top: '72%', left: '28%', size: 4, delay: '2.5s', duration: '13s' },
  { top: '58%', left: '62%', size: 3, delay: '0.8s', duration: '11s' },
]
</script>

<template>
  <div class="discover-particles" aria-hidden="true">
    <span
      v-for="(p, i) in particles"
      :key="i"
      class="discover-particles__dot"
      :style="{
        top: p.top,
        left: p.left,
        width: `${p.size}px`,
        height: `${p.size}px`,
        animationDelay: p.delay,
        animationDuration: p.duration,
      }"
    />
  </div>
</template>

<style scoped>
.discover-particles {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.discover-particles__dot {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 92, 138, 0.3);
  animation: particle-float 12s var(--ease-soft) infinite;
  will-change: transform, opacity;
}
</style>
