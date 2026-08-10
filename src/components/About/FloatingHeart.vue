<script setup>
const hearts = [
  { left: '18%', size: 12, delay: '0s', duration: '7.2s' },
  { left: '42%', size: 9, delay: '1.6s', duration: '8.4s' },
  { left: '64%', size: 14, delay: '3.1s', duration: '6.8s' },
  { left: '78%', size: 10, delay: '2.2s', duration: '9s' },
]
</script>

<template>
  <div class="about-hearts" aria-hidden="true">
    <span
      v-for="(heart, index) in hearts"
      :key="index"
      class="about-hearts__item"
      :style="{
        left: heart.left,
        width: `${heart.size}px`,
        height: `${heart.size}px`,
        animationDelay: heart.delay,
        animationDuration: heart.duration,
      }"
    >
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        />
      </svg>
    </span>
  </div>
</template>
