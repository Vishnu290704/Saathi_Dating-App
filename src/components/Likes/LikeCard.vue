<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  like: { type: Object, required: true },
})

defineEmits(['like', 'reject'])
</script>

<template>
  <article class="like-card glass-card">
    <RouterLink :to="`/profile/${like.profileId}`" class="like-card__media">
      <img :src="like.photo" :alt="like.name" loading="lazy" decoding="async" />
      <div class="like-card__media-gradient" aria-hidden="true" />
      <span v-if="like.verified" class="like-card__badge like-card__badge--verified" aria-label="Verified">
        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor" /></svg>
      </span>
      <span class="like-card__compat">{{ like.compatibility }}%</span>
    </RouterLink>

    <div class="like-card__body">
      <div class="like-card__head">
        <h3>{{ like.name }}, {{ like.age }}</h3>
        <p class="like-card__meta">{{ like.occupation }} · {{ like.distance }}</p>
        <p class="like-card__time">Liked you · {{ like.likedAt }}</p>
      </div>

      <div class="like-card__actions">
        <button type="button" class="like-card__btn like-card__btn--reject" aria-label="Reject" @click="$emit('reject', like.id)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>
        <RouterLink :to="`/profile/${like.profileId}`" class="like-card__btn like-card__btn--view">View</RouterLink>
        <button type="button" class="like-card__btn like-card__btn--like" aria-label="Like back" @click="$emit('like', like.id)">
          <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor" /></svg>
        </button>
      </div>
    </div>
  </article>
</template>
