<script setup>
import { ref } from 'vue'

defineProps({
  duration: { type: String, default: '0:15' },
})

const playing = ref(false)
const bars = [38, 62, 44, 78, 52, 68, 46, 72, 40, 64, 56, 80]

const toggle = () => {
  playing.value = !playing.value
}
</script>

<template>
  <div class="voice-intro" :class="{ 'is-playing': playing }">
    <button type="button" class="voice-intro__play" aria-label="Play voice intro" @click="toggle">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 5v14l11-7z" />
      </svg>
    </button>
    <div class="voice-intro__wave" aria-hidden="true">
      <span
        v-for="(h, i) in bars"
        :key="i"
        class="voice-intro__bar"
        :style="{ transform: `scaleY(${h / 100})`, animationDelay: `${i * 0.07}s` }"
      />
    </div>
    <span class="voice-intro__duration">{{ duration }}</span>
  </div>
</template>
