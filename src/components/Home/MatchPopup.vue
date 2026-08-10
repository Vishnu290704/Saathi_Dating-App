<script setup>
</script>

<template>
  <div class="match-popup" role="status" aria-live="polite">
    <span class="match-popup__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        />
      </svg>
    </span>
    <div class="match-popup__text">
      <span class="match-popup__title">It's a Match</span>
      <span class="match-popup__sub">You &amp; Aria liked each other</span>
    </div>
    <span class="match-popup__chevron" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 18l6-6-6-6" />
      </svg>
    </span>
  </div>
</template>
