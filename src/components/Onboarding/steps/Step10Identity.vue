<script setup>
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { identityOptions } from '@/data/onboardingOptions'
import StepShell from '../StepShell.vue'
import ChipGroup from '../ChipGroup.vue'

const { draft, canContinue, next } = useOnboardingStore()
</script>

<template>
  <StepShell
    title="Identity & community"
    subtitle="Share tags that help you find your people. Optional depth, zero judgment."
    :can-continue="canContinue"
    @continue="next"
  >
    <ChipGroup v-model="draft.identity" :options="identityOptions" :max="6" />
  </StepShell>
</template>
