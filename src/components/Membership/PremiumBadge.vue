<script setup>
defineProps({
  label: {
    type: String,
    default: 'Most Popular',
  },
})
</script>

<template>
  <span class="premium-badge">
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm2.7-2h8.6l.9-5.4-2.1 2.2L12 8l-3.1 2.8-2.1-2.2L7.7 14z" />
    </svg>
    {{ label }}
  </span>
</template>
