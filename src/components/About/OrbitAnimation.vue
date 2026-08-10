<script setup>
import OrbitRing from './OrbitRing.vue'
import CenterLogo from './CenterLogo.vue'
import ConnectionLine from './ConnectionLine.vue'
import AvatarOrbit from './AvatarOrbit.vue'
import FloatingHeart from './FloatingHeart.vue'
import Sparkles from './Sparkles.vue'

defineProps({
  active: {
    type: Boolean,
    default: true,
  },
})

const particles = [
  { top: '12%', left: '18%', size: 5, delay: '0s', duration: '9s' },
  { top: '22%', left: '78%', size: 4, delay: '1.2s', duration: '11s' },
  { top: '68%', left: '14%', size: 6, delay: '2.4s', duration: '8s' },
  { top: '74%', left: '82%', size: 4, delay: '0.6s', duration: '10s' },
  { top: '46%', left: '8%', size: 3, delay: '3s', duration: '12s' },
  { top: '38%', left: '90%', size: 5, delay: '1.8s', duration: '9.5s' },
  { top: '86%', left: '48%', size: 4, delay: '2.1s', duration: '10.5s' },
  { top: '8%', left: '52%', size: 3, delay: '0.4s', duration: '8.5s' },
]
</script>

<template>
  <div class="about-orbit" :aria-hidden="!active">
    <div class="about-orbit__stage">
      <div class="about-orbit__core-glow" />

      <div class="about-particles">
        <span
          v-for="(dot, index) in particles"
          :key="index"
          class="about-particles__dot"
          :style="{
            top: dot.top,
            left: dot.left,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            animationDelay: dot.delay,
            animationDuration: dot.duration,
          }"
        />
      </div>

      <OrbitRing variant="outer" />
      <OrbitRing variant="middle" />
      <OrbitRing variant="inner" />

      <ConnectionLine />
      <AvatarOrbit />
      <CenterLogo />
      <FloatingHeart />
      <Sparkles />
    </div>
  </div>
</template>
