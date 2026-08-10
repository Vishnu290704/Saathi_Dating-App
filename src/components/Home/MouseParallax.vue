<script setup>
import { useMouseParallax } from '@/composables/useMouseParallax'

const { targetRef, style } = useMouseParallax({
  maxTilt: 6,
  maxShift: 10,
  dampen: 0.1,
})
</script>

<template>
  <div ref="targetRef" class="mouse-parallax">
    <div class="mouse-parallax__inner" :style="style">
      <slot />
    </div>
  </div>
</template>
