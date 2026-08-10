<script setup>
import { ref } from 'vue'
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { generateBioSuggestions } from '@/services/onboardingService'
import StepShell from '../StepShell.vue'

const { draft, canContinue, next } = useOnboardingStore()
const suggestions = ref([])
const loadingAi = ref(false)

const loadAi = async () => {
  loadingAi.value = true
  const res = await generateBioSuggestions({ name: draft.value.firstName })
  suggestions.value = res.suggestions
  loadingAi.value = false
}

const apply = (text) => {
  draft.value.about = text.slice(0, 500)
}
</script>

<template>
  <StepShell
    title="About you"
    subtitle="Share what makes you uniquely you — up to 500 characters."
    :can-continue="canContinue"
    @continue="next"
  >
    <div class="onboarding-field">
      <label for="about">Bio</label>
      <textarea id="about" v-model="draft.about" rows="5" maxlength="500" placeholder="Start with what you're passionate about…" />
      <p class="onboarding-field__hint">{{ draft.about.length }} / 500</p>
    </div>
    <button type="button" class="onboarding-btn onboarding-btn--ghost" @click="loadAi">
      {{ loadingAi ? 'Generating…' : '✨ AI Bio Suggestions' }}
    </button>
    <div v-if="suggestions.length" class="choice-grid" style="margin-top: 1rem">
      <button
        v-for="(s, i) in suggestions"
        :key="i"
        type="button"
        class="choice-card"
        @click="apply(s)"
      >
        <span class="choice-card__desc">{{ s }}</span>
      </button>
    </div>
  </StepShell>
</template>
