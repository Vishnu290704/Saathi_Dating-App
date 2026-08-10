<script setup>
import { watch, computed, defineAsyncComponent } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import OnboardingLayout from '@/layouts/OnboardingLayout.vue'
import OnboardingHeader from '@/components/Onboarding/OnboardingHeader.vue'
import { useOnboardingStore } from '@/composables/useOnboardingStore'

const route = useRoute()
const router = useRouter()
const { step, setStep, TOTAL_STEPS } = useOnboardingStore()

const stepModules = {
  1: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step01Phone.vue')),
  2: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step02Notifications.vue')),
  3: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step03Location.vue')),
  4: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step04Basics.vue')),
  5: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step05Gender.vue')),
  6: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step06Email.vue')),
  7: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step07Goals.vue')),
  8: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step08Lifestyle.vue')),
  9: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step09Experiences.vue')),
  10: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step10Identity.vue')),
  11: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step11Family.vue')),
  12: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step12Growth.vue')),
  13: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step13Photos.vue')),
  14: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step14About.vue')),
  15: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step15Prompts.vue')),
  16: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step16Interests.vue')),
  17: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step17Preferences.vue')),
  18: defineAsyncComponent(() => import('@/components/Onboarding/steps/Step18Complete.vue')),
}

const CurrentStep = computed(() => stepModules[step.value] || stepModules[1])

watch(
  () => route.params.step,
  (raw) => {
    const n = Number(raw) || 1
    setStep(Math.min(Math.max(n, 1), TOTAL_STEPS))
  },
  { immediate: true },
)

watch(step, (n) => {
  if (String(route.params.step) !== String(n)) {
    router.replace({ name: 'onboarding', params: { step: String(n) } })
  }
})
</script>

<template>
  <OnboardingLayout>
    <OnboardingHeader :show-back="step < 18" />
    <Transition name="step" mode="out-in">
      <component :is="CurrentStep" :key="step" />
    </Transition>
  </OnboardingLayout>
</template>
