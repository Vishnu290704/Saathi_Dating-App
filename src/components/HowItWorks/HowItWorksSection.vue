<script setup>
import { computed, watch, ref } from 'vue'
import { useInView } from '@/composables/useInView'
import GlowBackground from './GlowBackground.vue'
import FloatingParticles from './FloatingParticles.vue'
import StepCard from './StepCard.vue'

const { targetRef, isInView } = useInView({ threshold: 0.08, rootMargin: '80px 0px' })
const isRevealed = ref(false)

watch(isInView, (visible) => {
  if (visible) isRevealed.value = true
})

const sectionClass = computed(() => ({
  'is-in-view': isInView.value,
  'is-revealed': isRevealed.value,
}))

const steps = [
  {
    step: '01',
    title: 'Create Account',
    description:
      'Join in minutes with a calm onboarding flow — secure sign-up, gentle prompts, and privacy you can trust from day one.',
    icon: 'account',
    gradientIcon: true,
  },
  {
    step: '02',
    title: 'Build Your Profile',
    description:
      'Show the real you with photos, voice intros, and interests that reflect your personality — verified and beautifully presented.',
    icon: 'profile',
    gradientIcon: false,
  },
  {
    step: '03',
    title: 'Discover Compatible Matches',
    description:
      'Saathi\'s AI surfaces people aligned with your values and energy — thoughtful recommendations, not endless noise.',
    icon: 'match',
    gradientIcon: true,
  },
  {
    step: '04',
    title: 'Start Meaningful Conversations',
    description:
      'Open with confidence in a premium chat space — typing indicators, voice notes, and read receipts keep momentum natural.',
    icon: 'chat',
    gradientIcon: false,
  },
]
</script>

<template>
  <section
    ref="targetRef"
    id="how-it-works"
    class="how-it-works"
    :class="sectionClass"
    aria-labelledby="how-it-works-title"
  >
    <GlowBackground />
    <FloatingParticles />

    <div class="how-it-works__inner">
      <header class="how-it-works__header">
        <p class="how-it-works__label">How It Works</p>
        <h2 id="how-it-works-title" class="how-it-works__title">
          Your Journey to Meaningful Connections
        </h2>
        <p class="how-it-works__desc">
          Discover how Saathi helps you find genuine relationships in just a few simple steps.
        </p>
      </header>

      <div class="how-it-works__grid">
        <StepCard
          v-for="(item, index) in steps"
          :key="item.step"
          v-bind="item"
          :index="index"
        />
      </div>
    </div>
  </section>
</template>
