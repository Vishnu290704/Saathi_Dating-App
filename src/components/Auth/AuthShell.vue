<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})
</script>

<template>
  <div class="auth-page">
    <div class="auth-page__aurora" aria-hidden="true" />
    <div class="auth-card">
      <RouterLink to="/" class="auth-card__brand">
        <span class="auth-card__mark">
          <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
        </span>
        <span class="auth-card__name">Saathi</span>
      </RouterLink>
      <h1 class="auth-card__title">{{ title }}</h1>
      <p v-if="subtitle" class="auth-card__subtitle">{{ subtitle }}</p>
      <slot />
    </div>
  </div>
</template>

<style>
@import '@/styles/Auth.css';
</style>
