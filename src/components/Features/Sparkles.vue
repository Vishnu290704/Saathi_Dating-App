<script setup>
const sparkles = [
  { top: '12%', left: '8%', size: 11, delay: '0s', duration: '3.6s' },
  { top: '28%', left: '88%', size: 9, delay: '1.1s', duration: '4.2s' },
  { top: '55%', left: '4%', size: 10, delay: '2s', duration: '3.8s' },
  { top: '72%', left: '92%', size: 12, delay: '0.7s', duration: '4.5s' },
  { top: '88%', left: '48%', size: 8, delay: '1.8s', duration: '3.4s' },
]
</script>

<template>
  <div class="features-sparkles" aria-hidden="true">
    <span
      v-for="(sparkle, index) in sparkles"
      :key="index"
      class="features-sparkles__item"
      :style="{
        top: sparkle.top,
        left: sparkle.left,
        width: `${sparkle.size}px`,
        height: `${sparkle.size}px`,
        animationDelay: sparkle.delay,
        animationDuration: sparkle.duration,
      }"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 2l1.4 4.2L18 7.6l-4.6 1.4L12 13l-1.4-4L6 7.6l4.6-1.4L12 2zm7.5 9l.8 2.4 2.5.8-2.5.8-.8 2.4-.8-2.4-2.5-.8 2.5-.8.8-2.4z"
        />
      </svg>
    </span>
  </div>
</template>
