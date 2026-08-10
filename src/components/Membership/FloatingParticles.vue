<script setup>
const particles = [
  { top: '10%', left: '8%', size: 4, delay: '0s', duration: '11s' },
  { top: '25%', left: '92%', size: 5, delay: '1.5s', duration: '9s' },
  { top: '50%', left: '4%', size: 3, delay: '2.5s', duration: '12s' },
  { top: '70%', left: '88%', size: 4, delay: '0.8s', duration: '10s' },
  { top: '85%', left: '45%', size: 3, delay: '3s', duration: '8s' },
  { top: '40%', left: '95%', size: 4, delay: '1.8s', duration: '11s' },
]
</script>

<template>
  <div class="membership-page__particles" aria-hidden="true">
    <span
      v-for="(p, i) in particles"
      :key="i"
      class="membership-page__particle"
      :style="{
        top: p.top,
        left: p.left,
        width: `${p.size}px`,
        height: `${p.size}px`,
        animationDelay: p.delay,
        animationDuration: p.duration,
        opacity: 0.4,
      }"
    />
  </div>
</template>
