<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  count: { type: Number, default: 0 },
})
</script>

<template>
  <RouterLink to="/notifications" class="discover-notify" aria-label="Notifications">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
    <span v-if="count > 0" class="discover-notify__badge">{{ count }}</span>
  </RouterLink>
</template>
