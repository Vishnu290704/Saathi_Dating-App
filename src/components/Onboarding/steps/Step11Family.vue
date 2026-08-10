<script setup>
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { familyOptions } from '@/data/onboardingOptions'
import StepShell from '../StepShell.vue'
import ChipGroup from '../ChipGroup.vue'

const { draft, canContinue, next } = useOnboardingStore()
</script>

<template>
  <StepShell
    title="Family plans"
    subtitle="Help matches understand where you are with kids and family."
    :can-continue="canContinue"
    @continue="next"
  >
    <ChipGroup v-model="draft.family" :options="familyOptions" :max="3" />
  </StepShell>
</template>
