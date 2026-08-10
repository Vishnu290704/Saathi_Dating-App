<script setup>
import { useFloatingAnimation } from '@/composables/useFloatingAnimation'

const { particles } = useFloatingAnimation()
</script>

<template>
  <div class="particles" aria-hidden="true">
    <span
      v-for="particle in particles"
      :key="particle.id"
      class="particles__dot"
      :style="particle.style"
    />
  </div>
</template>
