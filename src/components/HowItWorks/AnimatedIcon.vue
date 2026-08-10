<script setup>
defineProps({
  variant: {
    type: String,
    required: true,
    validator: (v) => ['account', 'profile', 'match', 'chat'].includes(v),
  },
  gradient: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div class="animated-icon" :class="{ 'animated-icon--gradient': gradient }">
    <span class="animated-icon__ring" aria-hidden="true" />
    <span v-if="variant === 'match'" class="animated-icon__connection" aria-hidden="true" />

    <span class="animated-icon__circle">
      <!-- Create Account -->
      <svg
        v-if="variant === 'account'"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        aria-hidden="true"
      >
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
        <polyline points="10 17 15 12 10 7" />
        <line x1="15" y1="12" x2="3" y2="12" />
      </svg>

      <!-- Build Profile -->
      <svg
        v-else-if="variant === 'profile'"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        aria-hidden="true"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>

      <!-- Discover Matches -->
      <svg
        v-else-if="variant === 'match'"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>

      <!-- Conversations -->
      <svg
        v-else
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        aria-hidden="true"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>

      <span v-if="variant === 'chat'" class="animated-icon__online" aria-hidden="true" />
    </span>
  </div>
</template>
