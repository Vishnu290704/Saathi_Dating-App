<script setup>
import { useCursorGlow } from '@/composables/useCursorGlow'

const { glowRef, visible } = useCursorGlow()
</script>

<template>
  <div
    ref="glowRef"
    class="cursor-glow"
    :class="{ 'is-visible': visible }"
    aria-hidden="true"
  />
</template>
