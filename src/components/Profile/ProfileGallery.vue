<script setup>
import { RouterLink } from 'vue-router'
import { useProfile } from '@/composables/useProfile'

defineEmits(['open'])

const { galleryPhotos } = useProfile()
</script>

<template>
  <section class="profile-card glass-card">
    <div class="profile-card__head">
      <h2 class="profile-card__title">Photos</h2>
      <RouterLink to="/profile/edit" class="profile-card__link">Manage</RouterLink>
    </div>
    <div class="profile-gallery">
      <button
        v-for="(photo, i) in galleryPhotos"
        :key="`${photo}-${i}`"
        type="button"
        class="profile-gallery__item"
        :aria-label="i === 0 ? 'Primary photo' : `Photo ${i + 1}`"
        @click="$emit('open', i)"
      >
        <img :src="photo" alt="" loading="lazy" decoding="async" />
        <span v-if="i === 0" class="profile-gallery__badge">Primary</span>
      </button>
      <div
        v-for="n in Math.max(0, 6 - galleryPhotos.length)"
        :key="`empty-${n}`"
        class="profile-gallery__item profile-gallery__item--empty"
      >
        <RouterLink to="/profile/edit">+</RouterLink>
      </div>
    </div>
  </section>
</template>
