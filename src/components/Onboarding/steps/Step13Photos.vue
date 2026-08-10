<script setup>
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import StepShell from '../StepShell.vue'
import PhotoUploadGrid from '@/components/Image/PhotoUploadGrid.vue'

const { draft, canContinue, next } = useOnboardingStore()
</script>

<template>
  <StepShell
    title="Show your best self"
    subtitle="Add 4–6 photos. First photo is your primary. Drag to reorder."
    :can-continue="canContinue"
    @continue="next"
  >
    <p class="onboarding-field__hint" style="margin-bottom: 0.75rem">
      {{ draft.photos.length }} / 6 photos · minimum 4 required
    </p>
    <PhotoUploadGrid v-model:photos="draft.photos" />
  </StepShell>
</template>
