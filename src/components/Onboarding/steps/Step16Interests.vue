<script setup>
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { interests } from '@/data/onboardingOptions'
import StepShell from '../StepShell.vue'
import ChipGroup from '../ChipGroup.vue'

const { draft, canContinue, next } = useOnboardingStore()
</script>

<template>
  <StepShell
    title="Interests"
    subtitle="Pick 3–15 interests so we can spark better matches and icebreakers."
    :can-continue="canContinue"
    @continue="next"
  >
    <p class="onboarding-field__hint" style="margin-bottom: 0.75rem">{{ draft.interests.length }} / 15 selected</p>
    <div style="max-height: 42vh; overflow-y: auto; padding-right: 0.25rem">
      <ChipGroup v-model="draft.interests" :options="interests" :max="15" />
    </div>
  </StepShell>
</template>
