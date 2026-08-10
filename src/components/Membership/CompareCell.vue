<script setup>
defineProps({
  value: { type: [Boolean, String], required: true },
})
</script>

<template>
  <span v-if="typeof value === 'string'" class="compare-cell compare-cell--text">{{ value }}</span>
  <span v-else-if="value" class="compare-cell compare-cell--yes" aria-label="Included">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  </span>
  <span v-else class="compare-cell compare-cell--no" aria-label="Not included">—</span>
</template>
