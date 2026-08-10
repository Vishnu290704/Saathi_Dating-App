<script setup>
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { requestNotificationPermission } from '@/services/onboardingService'
import { notificationBenefits } from '@/data/onboardingOptions'
import StepShell from '../StepShell.vue'

const { draft, canContinue, next, skip } = useOnboardingStore()
const loading = false

const allow = async () => {
  const res = await requestNotificationPermission()
  draft.value.notificationsAllowed = res.granted
  next()
}

const onSkip = () => {
  draft.value.notificationsAllowed = false
  skip()
}
</script>

<template>
  <StepShell
    title="Stay in the moment"
    subtitle="Notifications help you never miss a connection — you can change this anytime."
    continue-label="Allow Notifications"
    :can-continue="true"
    show-skip
    @continue="allow"
    @skip="onSkip"
  >
    <div class="choice-grid">
      <div v-for="b in notificationBenefits" :key="b.title" class="onboarding-glass">
        <p class="choice-card__label">{{ b.title }}</p>
        <p class="choice-card__desc">{{ b.desc }}</p>
      </div>
    </div>
  </StepShell>
</template>
