<script setup>
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { relationshipGoals } from '@/data/onboardingOptions'
import StepShell from '../StepShell.vue'
import ChoiceCard from '../ChoiceCard.vue'

const { draft, canContinue, next } = useOnboardingStore()
</script>

<template>
  <StepShell
    title="What brings you here?"
    subtitle="Be honest — it helps us match you with people who want the same thing."
    :can-continue="canContinue"
    @continue="next"
  >
    <ChoiceCard v-model="draft.relationshipGoal" :options="relationshipGoals" :columns="2" />
  </StepShell>
</template>
