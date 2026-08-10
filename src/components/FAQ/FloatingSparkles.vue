<script setup>
const sparkles = [
  { top: '8%', left: '12%', size: 10, delay: '0s', duration: '3.6s' },
  { top: '20%', left: '88%', size: 8, delay: '1.2s', duration: '4.1s' },
  { top: '55%', left: '6%', size: 9, delay: '2s', duration: '3.8s' },
  { top: '78%', left: '92%', size: 11, delay: '0.7s', duration: '4.4s' },
  { top: '42%', left: '94%', size: 7, delay: '1.8s', duration: '3.5s' },
]
</script>

<template>
  <div class="faq__sparkles" aria-hidden="true">
    <span
      v-for="(s, i) in sparkles"
      :key="i"
      class="faq__sparkle"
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
