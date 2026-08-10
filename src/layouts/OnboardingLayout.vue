<script setup>
defineProps({
  showHearts: { type: Boolean, default: true },
})
</script>

<template>
  <div class="onboarding-app">
    <div class="onboarding-app__aurora" aria-hidden="true" />
    <div v-if="showHearts" class="onboarding-hearts" aria-hidden="true">
      <span
        v-for="i in 5"
        :key="i"
        class="onboarding-hearts__item"
        :style="{ left: `${10 + i * 16}%`, animationDelay: `${i * 0.8}s` }"
      >♥</span>
    </div>
    <div class="onboarding-app__main">
      <slot />
    </div>
  </div>
</template>

<style>
@import '@/styles/Onboarding.css';
</style>
