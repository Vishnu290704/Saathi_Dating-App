<script setup>
import avatar1 from '@/assets/images/avatar-1.jpg'
import avatar2 from '@/assets/images/avatar-2.jpg'
import avatar3 from '@/assets/images/avatar-3.jpg'
import avatar4 from '@/assets/images/avatar-4.jpg'
import heroCouple from '@/assets/images/hero-couple.jpg'

defineProps({
  variant: {
    type: String,
    required: true,
    validator: (v) => ['match', 'profile', 'chat'].includes(v),
  },
})
</script>

<template>
  <!-- AI Matching -->
  <div v-if="variant === 'match'" class="phone-screen phone-screen--match">
    <div class="phone-screen__bar">
      <span>Discover</span>
      <span class="phone-screen__bar-dot" aria-hidden="true" />
    </div>

    <div class="phone-screen__match-card">
      <img
        class="phone-screen__match-img"
        :src="avatar3"
        alt=""
        width="240"
        height="320"
        loading="lazy"
        decoding="async"
      />
      <span class="phone-screen__score">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
        94% match
      </span>
      <div class="phone-screen__match-info">
        <div class="phone-screen__match-name">Aria, 28</div>
        <div class="phone-screen__match-meta">Values · Travel · Art</div>
      </div>
    </div>

    <div class="phone-screen__actions">
      <span class="phone-screen__action phone-screen__action--pass" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </span>
      <span class="phone-screen__action phone-screen__action--like" aria-hidden="true">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      </span>
    </div>
  </div>

  <!-- Profile -->
  <div v-else-if="variant === 'profile'" class="phone-screen phone-screen--profile">
    <div class="phone-screen__bar">
      <span>Your Profile</span>
    </div>

    <div class="phone-screen__cover">
      <img :src="heroCouple" alt="" width="240" height="120" loading="lazy" decoding="async" />
      <span class="phone-screen__verified" aria-hidden="true">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
        </svg>
      </span>
    </div>

    <div class="phone-screen__section">
      <div class="phone-screen__section-title">Voice Intro</div>
      <div class="phone-screen__voice">
        <div class="phone-screen__voice-bars" aria-hidden="true">
          <span v-for="n in 5" :key="n" class="phone-screen__voice-bar" />
        </div>
        <span>0:24 · Tap to play</span>
      </div>
    </div>

    <div class="phone-screen__section">
      <div class="phone-screen__section-title">Interests</div>
      <div class="phone-screen__tags">
        <span class="phone-screen__tag">Photography</span>
        <span class="phone-screen__tag">Hiking</span>
        <span class="phone-screen__tag">Cooking</span>
        <span class="phone-screen__tag">Jazz</span>
      </div>
    </div>
  </div>

  <!-- Chat -->
  <div v-else class="phone-screen phone-screen--chat">
    <div class="phone-screen__bar">
      <span>Messages</span>
    </div>

    <div class="phone-screen__stories">
      <div v-for="(src, i) in [avatar1, avatar2, avatar4]" :key="i" class="phone-screen__story">
        <div class="phone-screen__story-ring">
          <img :src="src" alt="" width="36" height="36" loading="lazy" decoding="async" />
        </div>
        <span>{{ ['Aria', 'Leo', 'Maya'][i] }}</span>
      </div>
    </div>

    <div class="phone-screen__thread phone-screen__thread--active">
      <img class="phone-screen__thread-avatar" :src="avatar3" alt="" loading="lazy" decoding="async" />
      <div class="phone-screen__thread-body">
        <div class="phone-screen__thread-name">
          Aria
          <span class="phone-screen__online" aria-hidden="true" />
        </div>
        <div class="phone-screen__thread-msg">
          That sounds perfect
          <span class="phone-screen__typing" aria-hidden="true">
            <span /><span /><span />
          </span>
        </div>
      </div>
    </div>

    <div class="phone-screen__thread">
      <img class="phone-screen__thread-avatar" :src="avatar2" alt="" loading="lazy" decoding="async" />
      <div class="phone-screen__thread-body">
        <div class="phone-screen__thread-name">Leo</div>
        <div class="phone-screen__thread-msg">Voice message · 0:12</div>
      </div>
    </div>
  </div>
</template>
