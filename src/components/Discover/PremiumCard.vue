<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="premium-card">
    <div class="premium-card__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L9 8.5 2 9.5l5.5 4.5L5 21l7-4.5L19 21l-2.5-7L22 9.5l-7-1L12 2z" />
      </svg>
    </div>
    <h3 class="premium-card__title">Go Premium</h3>
    <p class="premium-card__desc">
      Unlock unlimited likes, see who likes you &amp; more.
    </p>
    <RouterLink class="premium-card__btn btn-ripple" to="/membership">
      Upgrade Now
    </RouterLink>
  </div>
</template>
