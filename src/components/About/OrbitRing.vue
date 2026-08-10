<script setup>
defineProps({
  variant: {
    type: String,
    required: true,
    validator: (value) => ['outer', 'middle', 'inner'].includes(value),
  },
})
</script>

<template>
  <div class="orbit-ring" :class="`orbit-ring--${variant}`" aria-hidden="true">
    <div class="orbit-ring__stroke" />
  </div>
</template>
