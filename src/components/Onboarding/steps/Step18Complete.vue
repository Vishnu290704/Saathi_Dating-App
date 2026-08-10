<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { createProfileFromOnboarding } from '@/services/profileService'
import StepShell from '../StepShell.vue'

const router = useRouter()
const { draft, completionPercent, clear } = useOnboardingStore()
const loading = ref(false)
const particles = ref([])

onMounted(() => {
  particles.value = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 1.2,
    size: 6 + Math.random() * 10,
  }))
})

const start = async () => {
  loading.value = true
  try {
    await createProfileFromOnboarding(draft.value)
    clear()
    router.push({ name: 'discover' })
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <StepShell
    title="You're all set"
    subtitle="Your Saathi profile is ready. Real connections start here."
    continue-label="Start Matching"
    :can-continue="true"
    :loading="loading"
    @continue="start"
  >
    <div class="onboarding-complete onboarding-glass" style="position: relative; overflow: hidden">
      <span
        v-for="p in particles"
        :key="p.id"
        aria-hidden="true"
        style="position: absolute; border-radius: 50%; background: var(--gradient-brand); opacity: 0.35; animation: onb-float 2s ease-in-out infinite"
        :style="{
          left: p.x + '%',
          top: (10 + (p.id % 5) * 15) + '%',
          width: p.size + 'px',
          height: p.size + 'px',
          animationDelay: p.delay + 's',
        }"
      />
      <div class="onboarding-complete__emoji" aria-hidden="true">💖</div>
      <p class="onboarding-complete__score">{{ completionPercent }}%</p>
      <p class="choice-card__label">Profile complete</p>
      <p class="choice-card__desc" style="margin-top: 0.5rem">
        Welcome{{ draft.firstName ? `, ${draft.firstName}` : '' }}. Your matches are waiting.
      </p>
    </div>
  </StepShell>
</template>
