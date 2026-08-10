<script setup>
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import StepShell from '../StepShell.vue'

const { draft, canContinue, age, next } = useOnboardingStore()
</script>

<template>
  <StepShell
    title="A little about you"
    subtitle="Your name and birthday help us keep Saathi safe and age-appropriate."
    :can-continue="canContinue"
    @continue="next"
  >
    <div class="onboarding-field">
      <label for="firstName">First name</label>
      <input id="firstName" v-model="draft.firstName" type="text" maxlength="40" autocomplete="given-name" placeholder="Priya" />
    </div>
    <div class="onboarding-field">
      <label for="lastName">Last name</label>
      <input id="lastName" v-model="draft.lastName" type="text" maxlength="40" autocomplete="family-name" placeholder="Sharma" />
    </div>
    <div class="onboarding-field">
      <label for="birthday">Birthday</label>
      <input id="birthday" v-model="draft.birthday" type="date" />
      <p v-if="draft.birthday" class="onboarding-field__hint">You are {{ age }} years old</p>
    </div>
    <p class="onboarding-field__warn">
      Once confirmed, your name and age cannot be changed later. Please double-check.
    </p>
  </StepShell>
</template>
