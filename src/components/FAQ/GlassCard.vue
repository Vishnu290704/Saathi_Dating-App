<script setup>
defineProps({
  delayIndex: {
    type: Number,
    default: 0,
  },
})
</script>

<template>
  <div class="faq-glass">
    <div
      class="faq-glass__shell"
      :class="delayIndex > 0 ? `faq-glass__shell--d${delayIndex}` : undefined"
    >
      <div class="faq-glass__glow" aria-hidden="true" />
      <div class="faq-glass__body">
        <slot />
      </div>
    </div>
  </div>
</template>
