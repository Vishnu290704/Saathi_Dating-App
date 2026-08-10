<script setup>
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { selfGrowthOptions } from '@/data/onboardingOptions'
import StepShell from '../StepShell.vue'
import ChipGroup from '../ChipGroup.vue'

const { draft, canContinue, next } = useOnboardingStore()
</script>

<template>
  <StepShell
    title="Self growth"
    subtitle="What are you investing in? Pick up to 3."
    :can-continue="canContinue"
    @continue="next"
  >
    <p class="onboarding-field__hint" style="margin-bottom: 0.75rem">{{ draft.selfGrowth.length }} / 3 selected</p>
    <ChipGroup v-model="draft.selfGrowth" :options="selfGrowthOptions" :max="3" />
  </StepShell>
</template>
