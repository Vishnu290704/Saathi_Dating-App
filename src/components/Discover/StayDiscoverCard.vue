<script setup>
import { computed, ref } from 'vue'
import { formatHeight } from '@/utils/stayProfile'
import ImageViewer from '@/components/Image/ImageViewer.vue'

const props = defineProps({
  profile: { type: Object, required: true },
  photoIndex: { type: Number, default: 0 },
  likeOpacity: { type: Number, default: 0 },
  nopeOpacity: { type: Number, default: 0 },
})

const emit = defineEmits(['prev-photo', 'next-photo', 'report'])

const viewerOpen = ref(false)

const photo = computed(
  () => props.profile.photos[props.photoIndex] || props.profile.photos[0] || '',
)

const tags = computed(() =>
  [...(props.profile.hobbies || []), ...(props.profile.interests || [])].slice(0, 6),
)
</script>

<template>
  <article class="discover-card">
    <div class="stamp like-stamp" :style="{ opacity: likeOpacity }">LIKE</div>
    <div class="stamp nope-stamp" :style="{ opacity: nopeOpacity }">NOPE</div>

    <p v-if="profile.likedYou" class="discover-liked-you">Likes you</p>

    <div class="discover-card-media">
      <div class="photo-segments" aria-hidden="true">
        <span
          v-for="(_, i) in profile.photos"
          :key="i"
          :class="{ active: i === photoIndex }"
        />
      </div>

      <img :src="photo" :alt="profile.name" draggable="false" decoding="async" loading="lazy" />

      <button type="button" class="photo-hit left" aria-label="Previous photo" @click.stop="$emit('prev-photo')" />
      <button type="button" class="photo-hit right" aria-label="Next photo" @click.stop="$emit('next-photo')" />

      <button type="button" class="expand-btn" aria-label="Expand photo" @click.stop="viewerOpen = true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
        </svg>
      </button>

      <button type="button" class="media-report" @click.stop="$emit('report')">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
          <line x1="4" y1="22" x2="4" y2="15" />
        </svg>
        Block and report
      </button>
    </div>

    <div class="discover-card-info">
      <div class="info-scroll">
        <h2>{{ profile.name }}, {{ profile.age }}</h2>
        <p class="info-role">{{ profile.profession }}</p>
        <p class="info-location">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {{ profile.city }} · ~{{ profile.distanceKm }} km away
        </p>

        <p v-if="typeof profile.compatibility === 'number'" class="info-compat">
          {{ profile.compatibility }}% compatible
        </p>

        <div class="info-divider" />

        <p class="info-prompt-label">About {{ profile.name }}</p>
        <p class="info-prompt">{{ profile.bio }}</p>

        <div class="info-divider" />

        <div class="info-facts">
          <div>
            <span>Height</span>
            <strong>{{ formatHeight(profile.heightCm) }}</strong>
          </div>
          <div>
            <span>Looking for</span>
            <strong>{{ profile.lookingFor }}</strong>
          </div>
          <div>
            <span>Drinks</span>
            <strong>{{ profile.drinking }}</strong>
          </div>
          <div>
            <span>Smokes</span>
            <strong>{{ profile.smoking }}</strong>
          </div>
        </div>

        <div class="info-divider" />

        <p class="info-prompt-label">Interests</p>
        <div class="tag-row">
          <span v-for="tag in tags" :key="tag" class="tag">{{ tag }}</span>
        </div>

        <template v-if="profile.shared?.length">
          <div class="info-divider" />
          <p class="info-prompt-label">Why you might click</p>
          <div class="tag-row">
            <span v-for="s in profile.shared" :key="s" class="tag shared">{{ s }}</span>
          </div>
        </template>
      </div>
    </div>

    <ImageViewer
      v-model:open="viewerOpen"
      :photos="profile.photos"
      :start-index="photoIndex"
    />
  </article>
</template>
