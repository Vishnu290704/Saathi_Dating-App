<script setup>
const particles = [
  { top: '14%', left: '10%', size: 4, delay: '0s', duration: '10s' },
  { top: '22%', left: '88%', size: 5, delay: '1.5s', duration: '9s' },
  { top: '58%', left: '6%', size: 3, delay: '2.8s', duration: '11s' },
  { top: '72%', left: '92%', size: 4, delay: '0.8s', duration: '8.5s' },
  { top: '42%', left: '48%', size: 3, delay: '3.2s', duration: '12s' },
  { top: '86%', left: '28%', size: 4, delay: '1.2s', duration: '9.5s' },
]

const sparkles = [
  { top: '10%', left: '22%', size: 10, delay: '0s', duration: '3.4s' },
  { top: '18%', left: '76%', size: 8, delay: '1.1s', duration: '4s' },
  { top: '78%', left: '68%', size: 9, delay: '2s', duration: '3.6s' },
  { top: '64%', left: '14%', size: 7, delay: '0.6s', duration: '4.2s' },
]
</script>

<template>
  <div class="how-it-works__particles" aria-hidden="true">
    <span
      v-for="(dot, i) in particles"
      :key="`p-${i}`"
      class="how-it-works__particle"
      :style="{
        top: dot.top,
        left: dot.left,
        width: `${dot.size}px`,
        height: `${dot.size}px`,
        animationDelay: dot.delay,
        animationDuration: dot.duration,
        opacity: 0.4,
      }"
    />
  </div>

  <div class="how-it-works__sparkles" aria-hidden="true">
    <span
      v-for="(s, i) in sparkles"
      :key="`s-${i}`"
      class="how-it-works__sparkle"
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
        <path
          d="M12 2l1.4 4.2L18 7.6l-4.6 1.4L12 13l-1.4-4L6 7.6l4.6-1.4L12 2z"
        />
      </svg>
    </span>
  </div>
</template>
