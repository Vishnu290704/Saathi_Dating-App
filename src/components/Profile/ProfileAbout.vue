<script setup>
import { computed } from 'vue'
import { useProfile } from '@/composables/useProfile'

const { profile } = useProfile()

const details = computed(() => {
  const p = profile.value || {}
  return [
    { label: 'Lifestyle', value: p.lifestyle || '—' },
    { label: 'Smoking', value: p.smoking || '—' },
    { label: 'Drinking', value: p.drinking || '—' },
    { label: 'Zodiac', value: p.zodiac || '—' },
    { label: 'Relationship Goal', value: p.relationshipGoal || '—' },
    { label: 'Kids', value: p.kids || (Array.isArray(p.family) ? p.family[0] : '') || '—' },
  ]
})
</script>

<template>
  <section class="profile-card glass-card">
    <h2 class="profile-card__title">About Me</h2>
    <p class="profile-card__text">{{ profile?.bio || 'No bio yet. Add one in Edit Profile.' }}</p>
    <div class="profile-details-grid">
      <div v-for="row in details" :key="row.label" class="profile-details-grid__item">
        <dt>{{ row.label }}</dt>
        <dd>{{ row.value }}</dd>
      </div>
    </div>
  </section>
</template>
