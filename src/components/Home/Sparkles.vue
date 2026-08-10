<script setup>
import { useFloatingAnimation } from '@/composables/useFloatingAnimation'

const { sparkles } = useFloatingAnimation()
</script>

<template>
  <div class="sparkles" aria-hidden="true">
    <span
      v-for="(sparkle, index) in sparkles"
      :key="index"
      class="sparkles__item"
      :style="sparkle.style"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 2l1.4 4.2L18 7.6l-4.6 1.4L12 13l-1.4-4L6 7.6l4.6-1.4L12 2zm7.5 9l.8 2.4 2.5.8-2.5.8-.8 2.4-.8-2.4-2.5-.8 2.5-.8.8-2.4zM4.5 14l.7 2.1 2.2.7-2.2.7-.7 2.1-.7-2.1-2.2-.7 2.2-.7.7-2.1z"
        />
      </svg>
    </span>
  </div>
</template>
