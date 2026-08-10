<script setup>
const sparkles = [
  { top: '12%', left: '18%', size: 10, delay: '0s', duration: '3.5s' },
  { top: '30%', left: '82%', size: 8, delay: '1.2s', duration: '4s' },
  { top: '65%', left: '10%', size: 9, delay: '2s', duration: '3.8s' },
  { top: '78%', left: '75%', size: 11, delay: '0.6s', duration: '4.2s' },
]
</script>

<template>
  <div class="membership-page__sparkles" aria-hidden="true">
    <span
      v-for="(s, i) in sparkles"
      :key="i"
      class="membership-page__sparkle"
      :style="{
        top: s.top,
        left: s.left,
        width: `${s.size}px`,
        height: `${s.size}px`,
        animationDelay: s.delay,
        animationDuration: s.duration,
      }"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2l1.4 4.2L18 7.6l-4.6 1.4L12 13l-1.4-4L6 7.6l4.6-1.4L12 2z" />
      </svg>
    </span>
  </div>
</template>
