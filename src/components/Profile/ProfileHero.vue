<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useProfile } from '@/composables/useProfile'

const emit = defineEmits(['open-gallery'])

const {
  profile,
  primaryPhoto,
  fullName,
  shortBio,
  lookingForLabel,
  completionPercent,
} = useProfile()

const ringStyle = computed(() => {
  const p = completionPercent.value
  return {
    background: `conic-gradient(#ff5c8a ${p * 3.6}deg, rgba(255, 214, 229, 0.55) 0)`,
  }
})

const share = async () => {
  const url = `${window.location.origin}/profile`
  try {
    if (navigator.share) {
      await navigator.share({ title: 'My Saathi Profile', url })
    } else {
      await navigator.clipboard.writeText(url)
    }
  } catch {
    /* cancelled */
  }
}
</script>

<template>
  <section v-if="profile" class="profile-hero glass-card">
    <div class="profile-hero__completion" :title="`${completionPercent}% complete`">
      <div class="profile-hero__ring" :style="ringStyle">
        <div class="profile-hero__ring-inner">
          <span>{{ completionPercent }}%</span>
          <small>Complete</small>
        </div>
      </div>
    </div>

    <div class="profile-hero__layout">
      <button
        type="button"
        class="profile-hero__photo"
        aria-label="View primary photo"
        @click="emit('open-gallery', 0)"
      >
        <img
          v-if="primaryPhoto"
          :src="primaryPhoto"
          :alt="fullName"
          fetchpriority="high"
          decoding="async"
        />
        <div v-else class="profile-hero__photo-empty">Add photo</div>
        <span class="profile-hero__primary-badge">Primary</span>
      </button>

      <div class="profile-hero__info">
        <div class="profile-hero__title-row">
          <h1 class="profile-hero__name">
            {{ fullName }}
            <span v-if="profile.verified" class="profile-hero__verified" aria-label="Verified">
              <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor" /></svg>
            </span>
          </h1>
        </div>

        <p class="profile-hero__meta">
          <template v-if="profile.age">{{ profile.age }}</template>
          <template v-if="profile.age && profile.location"> · </template>
          {{ profile.location || 'Location not set' }}
        </p>

        <p v-if="profile.online !== false" class="profile-hero__online">
          <span class="profile-hero__online-dot" />Online now
        </p>

        <div class="profile-hero__badges">
          <span class="profile-badge profile-badge--compat">{{ lookingForLabel !== '—' ? 'Match ready' : 'Getting started' }}</span>
          <span v-if="profile.verified" class="profile-badge profile-badge--verified">Verified</span>
          <span v-if="profile.premium" class="profile-badge profile-badge--premium">Premium</span>
          <span v-if="profile.relationshipGoal" class="profile-badge">{{ profile.relationshipGoal }}</span>
        </div>

        <p v-if="shortBio" class="profile-hero__bio">{{ shortBio }}</p>

        <div class="profile-hero__actions">
          <RouterLink to="/profile/edit" class="profile-hero__edit btn-ripple">Edit Profile</RouterLink>
          <button type="button" class="profile-hero__icon-btn" aria-label="Share profile" @click="share">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>
          </button>
          <RouterLink to="/settings" class="profile-hero__icon-btn" aria-label="Settings">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" /></svg>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
