<script setup>
import { computed, ref } from 'vue'
import { useProfile } from '@/composables/useProfile'

const { profile, completionPercent, completionTips } = useProfile()

const playing = ref(false)

const prompt = computed(() => {
  const list = profile.value?.prompts || []
  return list.find((p) => p.answer) || list[0] || null
})

const anthem = computed(() => profile.value?.anthem || null)
</script>

<template>
  <div class="profile-extras">
    <section class="profile-extra glass-card">
      <h3 class="profile-extra__title">Voice Intro</h3>
      <button type="button" class="profile-extra__voice" @click="playing = !playing">
        <span class="profile-extra__play" aria-hidden="true">
          <svg v-if="!playing" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          <svg v-else viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
        </span>
        <span class="profile-extra__wave" aria-hidden="true">
          <i v-for="n in 12" :key="n" :style="{ animationDelay: `${n * 0.05}s` }" />
        </span>
        <span class="profile-extra__dur">{{ profile?.voiceDuration || '0:30' }}</span>
      </button>
    </section>

    <section class="profile-extra glass-card">
      <h3 class="profile-extra__title">My Anthem</h3>
      <div v-if="anthem" class="profile-extra__anthem">
        <div class="profile-extra__album" />
        <div>
          <p class="profile-extra__song">{{ anthem.title }}</p>
          <p class="profile-extra__artist">{{ anthem.artist }}</p>
        </div>
      </div>
      <p v-else class="profile-card__muted">
        {{ profile?.social?.spotify ? `Spotify: ${profile.social.spotify}` : 'Connect Spotify in Edit Profile' }}
      </p>
    </section>

    <section class="profile-extra glass-card">
      <h3 class="profile-extra__title">My Prompt</h3>
      <template v-if="prompt?.answer">
        <p class="profile-extra__prompt-q">“{{ prompt.label }}”</p>
        <p class="profile-extra__prompt-a">{{ prompt.answer }}</p>
      </template>
      <p v-else class="profile-card__muted">Add profile prompts to stand out.</p>
    </section>

    <section v-if="completionTips.length" class="profile-extra glass-card profile-extra--tips">
      <h3 class="profile-extra__title">Boost to {{ Math.min(100, completionPercent + 25) }}%</h3>
      <ul class="profile-tips">
        <li v-for="tip in completionTips" :key="tip">{{ tip }}</li>
      </ul>
    </section>
  </div>
</template>
