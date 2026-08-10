<script setup>
defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <span class="expand-icon" :class="{ 'is-open': open }" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
      <path d="M12 5v14M5 12h14" />
    </svg>
  </span>
</template>
