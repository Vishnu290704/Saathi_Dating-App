<script setup>
const hearts = Array.from({ length: 4 }, (_, i) => ({
  id: i,
  left: `${15 + i * 18}%`,
  size: `${0.45 + (i % 2) * 0.12}rem`,
  delay: `${i * 2.2}s`,
  duration: `${12 + (i % 2) * 4}s`,
}))
</script>

<template>
  <div class="discover-hearts" aria-hidden="true">
    <span
      v-for="h in hearts"
      :key="h.id"
      class="discover-hearts__item"
      :style="{
        left: h.left,
        width: h.size,
        height: h.size,
        animationDelay: h.delay,
        animationDuration: h.duration,
      }"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        />
      </svg>
    </span>
  </div>
</template>

<style scoped>
.discover-hearts {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.discover-hearts__item {
  position: absolute;
  bottom: -5%;
  color: var(--color-rose-hot);
  opacity: 0.1;
  animation: heart-rise linear infinite;
  will-change: transform, opacity;
}

.discover-hearts__item svg {
  width: 100%;
  height: 100%;
  fill: currentColor;
}
</style>
