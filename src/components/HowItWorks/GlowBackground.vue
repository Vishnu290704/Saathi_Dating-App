<script setup>
</script>

<template>
  <div class="how-it-works__bg" aria-hidden="true">
    <div class="how-it-works__blob how-it-works__blob--1" />
    <div class="how-it-works__blob how-it-works__blob--2" />

    <svg class="how-it-works__lines" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="how-line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff5c8a" stop-opacity="0.1" />
          <stop offset="50%" stop-color="#ff7ba5" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#ff8a65" stop-opacity="0.1" />
        </linearGradient>
      </defs>
      <path d="M280 120 C 420 80, 520 80, 620 120" />
      <path d="M620 120 C 720 160, 820 160, 920 120" />
      <path d="M280 280 C 420 320, 520 320, 620 280" />
      <path d="M620 280 C 720 240, 820 240, 920 280" />
    </svg>
  </div>
</template>
