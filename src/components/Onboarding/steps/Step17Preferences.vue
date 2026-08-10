<script setup>
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import {
  interestedIn,
  religions,
  languages,
  educationLevels,
  smokingOptions,
  drinkingOptions,
} from '@/data/onboardingOptions'
import StepShell from '../StepShell.vue'
import ChipGroup from '../ChipGroup.vue'
import RangeDual from '../RangeDual.vue'

const { draft, canContinue, next } = useOnboardingStore()
</script>

<template>
  <StepShell
    title="Dating preferences"
    subtitle="Tell us who you'd love to meet. You can refine this anytime in Settings."
    :can-continue="canContinue"
    @continue="next"
  >
    <p class="choice-card__label" style="margin-bottom: 0.5rem">Interested in</p>
    <ChipGroup v-model="draft.preferences.interestedIn" :options="interestedIn.map(o => o.label)" :max="3" />

    <div style="margin-top: 1.25rem">
      <RangeDual v-model="draft.preferences.ageMin" label="Min age" :min="18" :max="draft.preferences.ageMax" />
      <RangeDual v-model="draft.preferences.ageMax" label="Max age" :min="draft.preferences.ageMin" :max="70" />
      <RangeDual v-model="draft.preferences.distance" label="Distance" :min="1" :max="100" suffix=" km" />
    </div>

    <p class="choice-card__label" style="margin: 1rem 0 0.5rem">Religion</p>
    <ChipGroup v-model="draft.preferences.religion" :options="religions" :max="4" />

    <p class="choice-card__label" style="margin: 1rem 0 0.5rem">Languages</p>
    <ChipGroup v-model="draft.preferences.languages" :options="languages" :max="5" />

    <p class="choice-card__label" style="margin: 1rem 0 0.5rem">Education</p>
    <ChipGroup v-model="draft.preferences.education" :options="educationLevels" :max="3" />

    <p class="choice-card__label" style="margin: 1rem 0 0.5rem">Smoking</p>
    <ChipGroup v-model="draft.preferences.smoking" :options="smokingOptions" :max="2" />

    <p class="choice-card__label" style="margin: 1rem 0 0.5rem">Drinking</p>
    <ChipGroup v-model="draft.preferences.drinking" :options="drinkingOptions" :max="2" />

    <label class="onboarding-toggle">
      <span>Verified profiles only</span>
      <input v-model="draft.preferences.verifiedOnly" type="checkbox" />
    </label>
    <label class="onboarding-toggle">
      <span>Premium members only</span>
      <input v-model="draft.preferences.premiumOnly" type="checkbox" />
    </label>
  </StepShell>
</template>
