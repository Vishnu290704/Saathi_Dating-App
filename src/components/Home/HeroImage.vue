<script setup>
import MatchPopup from './MatchPopup.vue'
import FloatingCard from './FloatingCard.vue'
import heroCouple from '@/assets/images/hero-couple.jpg'

defineSlots()
</script>

<template>
  <div class="hero-image gpu">
    <div class="hero-image__glow" aria-hidden="true" />

    <div class="hero-image__frame">
      <img
        class="hero-image__img"
        :src="heroCouple"
        alt="A couple sharing a warm, joyful moment together"
        width="900"
        height="1125"
        loading="eager"
        decoding="async"
        fetchpriority="high"
      />
      <div class="hero-image__overlay" aria-hidden="true" />
      <div class="hero-image__arc" aria-hidden="true" />

      <button class="hero-image__heart-btn" type="button" aria-label="Like this match">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      </button>

      <MatchPopup />
      <FloatingCard />
      <slot />
    </div>
  </div>
</template>
