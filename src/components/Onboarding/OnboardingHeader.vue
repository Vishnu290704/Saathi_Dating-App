<script setup>
import { useRouter } from 'vue-router'
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { saveOnboardingDraft } from '@/services/onboardingService'

const props = defineProps({
  showBack: { type: Boolean, default: true },
})

const router = useRouter()
const { step, TOTAL_STEPS, progress, back, saveLater } = useOnboardingStore()

const onBack = () => {
  if (step.value <= 1) {
    router.push('/signup')
    return
  }
  back()
}

const onSaveLater = async () => {
  saveLater()
  const store = useOnboardingStore()
  await saveOnboardingDraft(store.draft.value, step.value)
  router.push({ name: 'home' })
}
</script>

<template>
  <header class="onboarding-header">
    <button
      v-if="showBack"
      type="button"
      class="onboarding-header__back"
      aria-label="Go back"
      @click="onBack"
    >
      ← Back
    </button>
    <span v-else />

    <div class="onboarding-header__meta">
      <p class="onboarding-header__step">Step {{ step }} of {{ TOTAL_STEPS }}</p>
    </div>

    <button type="button" class="onboarding-header__save" @click="onSaveLater">
      Save &amp; Continue Later
    </button>
  </header>

  <div class="onboarding-progress" role="progressbar" :aria-valuenow="Math.round(progress)" aria-valuemin="0" aria-valuemax="100">
    <div class="onboarding-progress__fill" :style="{ transform: `scaleX(${progress / 100})` }" />
  </div>
</template>
