<script setup>
defineProps({
  delayIndex: {
    type: Number,
    default: 0,
  },
})
</script>

<template>
  <div class="glass-card">
    <div
      class="glass-card__shell"
      :class="delayIndex > 0 ? `glass-card__shell--delay-${delayIndex}` : undefined"
    >
      <div class="glass-card__glow" aria-hidden="true" />
      <div class="glass-card__body">
        <slot />
      </div>
    </div>
  </div>
</template>
