<script setup>
import { RouterLink } from 'vue-router'
import InterestChips from '@/components/Discover/InterestChips.vue'
import { useProfile } from '@/composables/useProfile'

const { profile } = useProfile()
</script>

<template>
  <section class="profile-card glass-card">
    <div class="profile-card__head">
      <h2 class="profile-card__title">Interests</h2>
      <RouterLink to="/profile/edit" class="profile-card__link">Edit</RouterLink>
    </div>
    <InterestChips v-if="profile?.interests?.length" :interests="profile.interests" />
    <p v-else class="profile-card__muted">Add interests to improve matches.</p>
  </section>
</template>
