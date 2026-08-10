<script setup>
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { lifeExperiences } from '@/data/onboardingOptions'
import StepShell from '../StepShell.vue'
import ChipGroup from '../ChipGroup.vue'

const { draft, canContinue, next } = useOnboardingStore()
</script>

<template>
  <StepShell
    title="Life experiences"
    subtitle="Choose up to 3 chapters that shaped who you are."
    :can-continue="canContinue"
    @continue="next"
  >
    <p class="onboarding-field__hint" style="margin-bottom: 0.75rem">{{ draft.experiences.length }} / 3 selected</p>
    <ChipGroup v-model="draft.experiences" :options="lifeExperiences" :max="3" />
  </StepShell>
</template>
