<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import DiscoverLayout from '@/components/Discover/DiscoverLayout.vue'
import AppPageHeader from '@/components/App/AppPageHeader.vue'
import InterestChips from '@/components/Discover/InterestChips.vue'
import VoiceIntro from '@/components/Discover/VoiceIntro.vue'
import GalleryStrip from '@/components/Discover/GalleryStrip.vue'
import { getProfileById } from '@/services/profileService'

const route = useRoute()
const profile = ref(null)
const activePhoto = ref(0)
const isPaused = ref(false)
let visibilityHandler = null

onMounted(async () => {
  profile.value = await getProfileById(route.params.id)
  visibilityHandler = () => { isPaused.value = document.hidden }
  document.addEventListener('visibilitychange', visibilityHandler, { passive: true })
})

onUnmounted(() => {
  document.removeEventListener('visibilitychange', visibilityHandler)
})
</script>

<template>
  <DiscoverLayout :is-paused="isPaused">
    <template #header>
      <AppPageHeader title="Profile" />
    </template>

    <div v-if="profile" class="app-page profile-details">
      <div class="app-page__content">
        <div class="profile-details__hero glass-card">
          <div class="profile-details__photo-wrap">
            <img
              class="profile-details__photo"
              :src="profile.photos[activePhoto]"
              :alt="`${profile.name}, ${profile.age}`"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
            <div class="profile-details__gradient" />
            <div class="profile-details__stories">
              <div
                v-for="(_, i) in profile.photos"
                :key="i"
                class="profile-details__story"
                :class="{ 'is-active': i === activePhoto }"
              />
            </div>
            <div class="profile-details__hero-info">
              <h1 class="profile-details__name">
                {{ profile.name }}, {{ profile.age }}
                <span v-if="profile.verified" class="profile-details__badge">✓</span>
              </h1>
              <p v-if="profile.online" class="profile-details__online"><span />Online now</p>
              <p class="profile-details__location">{{ profile.location }} · {{ profile.distance }}</p>
              <div class="profile-details__compat">
                {{ profile.compatibility }}% Match · {{ profile.matchLabel }}
              </div>
            </div>
          </div>
        </div>

        <div class="profile-details__grid">
          <section class="glass-card profile-details__section">
            <h2>About</h2>
            <p>{{ profile.bio }}</p>
          </section>

          <section class="glass-card profile-details__section">
            <h2>Details</h2>
            <dl class="profile-details__dl">
              <div><dt>Age</dt><dd>{{ profile.about.age }}</dd></div>
              <div><dt>Height</dt><dd>{{ profile.about.height }}</dd></div>
              <div><dt>Education</dt><dd>{{ profile.about.education }}</dd></div>
              <div><dt>Occupation</dt><dd>{{ profile.about.profession }}</dd></div>
              <div><dt>Religion</dt><dd>{{ profile.about.religion }}</dd></div>
              <div><dt>Languages</dt><dd>{{ profile.about.languages?.join(', ') }}</dd></div>
              <div><dt>Looking for</dt><dd>{{ profile.relationshipGoal }}</dd></div>
              <div><dt>Lifestyle</dt><dd>{{ profile.about.lifestyle }}</dd></div>
            </dl>
          </section>

          <section v-if="profile.commonInterests?.length" class="glass-card profile-details__section">
            <h2>Common Interests</h2>
            <InterestChips :interests="profile.commonInterests" />
          </section>

          <section class="glass-card profile-details__section">
            <h2>Interests</h2>
            <InterestChips :interests="profile.interests" />
          </section>

          <section class="glass-card profile-details__section">
            <h2>Voice Intro</h2>
            <VoiceIntro :duration="profile.voiceDuration" />
          </section>

          <section class="glass-card profile-details__section">
            <h2>Gallery</h2>
            <GalleryStrip :photos="profile.photos" :active="activePhoto" @select="activePhoto = $event" />
          </section>
        </div>
      </div>

      <div class="profile-details__actions">
        <button type="button" class="profile-details__btn profile-details__btn--skip">Pass</button>
        <RouterLink :to="`/messages`" class="profile-details__btn profile-details__btn--message">Message</RouterLink>
        <button type="button" class="profile-details__btn profile-details__btn--like">Like</button>
      </div>
    </div>
  </DiscoverLayout>
</template>

<style>
@import '@/styles/AppPages.css';
@import '@/styles/ProfileMedia.css';
@import '@/styles/ProfileDetails.css';
@import '@/styles/FilterDrawer.css';
</style>
