<script setup>
const sparkles = [
  { top: '10%', left: '72%', size: 12, delay: '0s', duration: '3.4s' },
  { top: '28%', left: '12%', size: 9, delay: '0.9s', duration: '4.1s' },
  { top: '70%', left: '84%', size: 11, delay: '1.7s', duration: '3.7s' },
  { top: '58%', left: '6%', size: 8, delay: '2.3s', duration: '4.4s' },
]
</script>

<template>
  <div class="about-sparkles" aria-hidden="true">
    <span
      v-for="(sparkle, index) in sparkles"
      :key="index"
      class="about-sparkles__item"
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
          d="M12 2l1.4 4.2L18 7.6l-4.6 1.4L12 13l-1.4-4L6 7.6l4.6-1.4L12 2zm7.5 9l.8 2.4 2.5.8-2.5.8-.8 2.4-.8-2.4-2.5-.8 2.5-.8.8-2.4zM4.5 14l.7 2.1 2.2.7-2.2.7-.7 2.1-.7-2.1-2.2-.7 2.2-.7.7-2.1z"
        />
      </svg>
    </span>
  </div>
</template>
