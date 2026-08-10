<script setup>
import { computed } from 'vue'
import { useProfile } from '@/composables/useProfile'

const { profile } = useProfile()

const stats = computed(() => {
  const p = profile.value || {}
  return [
    { label: 'Height', value: p.height || '—', icon: 'M3 17h18M7 17V7m10 10V7M5 7h4v10H5zm10 0h4v10h-4z' },
    { label: 'Looking for', value: p.relationshipGoal || '—', icon: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z' },
    { label: 'Religion', value: p.religion || '—', icon: 'M12 2L2 7v2h20V7L12 2zm0 7v13h-2V9H6v2h4v11h4V11h4V9h-6z' },
    { label: 'Languages', value: (p.languages || []).join(', ') || '—', icon: 'M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04z' },
    { label: 'Education', value: p.education || '—', icon: 'M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z' },
    { label: 'Occupation', value: p.occupation || '—', icon: 'M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z' },
  ]
})
</script>

<template>
  <div class="profile-stats">
    <article v-for="stat in stats" :key="stat.label" class="profile-stat glass-card">
      <span class="profile-stat__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path :d="stat.icon" fill="currentColor" /></svg>
      </span>
      <p class="profile-stat__label">{{ stat.label }}</p>
      <p class="profile-stat__value">{{ stat.value }}</p>
    </article>
  </div>
</template>
