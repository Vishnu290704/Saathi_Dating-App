<script setup>
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { genders } from '@/data/onboardingOptions'
import StepShell from '../StepShell.vue'
import ChoiceCard from '../ChoiceCard.vue'

const { draft, canContinue, next } = useOnboardingStore()
</script>

<template>
  <StepShell
    title="How do you identify?"
    subtitle="Select the option that feels right. You control what appears on your profile."
    :can-continue="canContinue"
    @continue="next"
  >
    <ChoiceCard v-model="draft.gender" :options="genders" />
    <div v-if="draft.gender === 'custom'" class="onboarding-field" style="margin-top: 1rem">
      <label for="customGender">Describe your gender</label>
      <input id="customGender" v-model="draft.genderCustom" type="text" maxlength="40" />
    </div>
    <label class="onboarding-toggle">
      <span>Show gender on profile</span>
      <input v-model="draft.showGenderOnProfile" type="checkbox" />
    </label>
  </StepShell>
</template>
