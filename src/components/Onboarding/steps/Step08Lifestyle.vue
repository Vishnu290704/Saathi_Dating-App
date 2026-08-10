<script setup>
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { lifestyleOptions } from '@/data/onboardingOptions'
import StepShell from '../StepShell.vue'
import ChipGroup from '../ChipGroup.vue'

const { draft, canContinue, next } = useOnboardingStore()
</script>

<template>
  <StepShell
    title="What's your lifestyle vibe?"
    subtitle="Pick up to 3 that feel most like you right now."
    :can-continue="canContinue"
    @continue="next"
  >
    <p class="onboarding-field__hint" style="margin-bottom: 0.75rem">{{ draft.lifestyle.length }} / 3 selected</p>
    <ChipGroup v-model="draft.lifestyle" :options="lifestyleOptions" :max="3" />
  </StepShell>
</template>
