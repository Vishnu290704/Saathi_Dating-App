<script setup>
import { computed, watch, ref } from 'vue'
import { useInView } from '@/composables/useInView'
import GradientBlob from './GradientBlob.vue'
import Sparkles from './Sparkles.vue'
import FeatureCard from './FeatureCard.vue'

const { targetRef, isInView } = useInView({ threshold: 0.08, rootMargin: '80px 0px' })
const isRevealed = ref(false)

watch(isInView, (visible) => {
  if (visible) isRevealed.value = true
})

const sectionClass = computed(() => ({
  'is-in-view': isInView.value,
  'is-revealed': isRevealed.value,
}))

const features = [
  {
    reverse: false,
    index: '01',
    label: 'AI Matching',
    title: 'Advanced',
    titleAccent: 'AI Matching',
    description:
      'Our compatibility engine reads between the lines — personality, values, and intent — to recommend people who feel naturally aligned, not algorithmically random.',
    highlights: [
      'AI compatibility engine',
      'Smart recommendations',
      'Personality-based matching',
    ],
    ctaLabel: 'Learn More',
    ctaTo: '/how-it-works',
    screen: 'match',
  },
  {
    reverse: true,
    index: '02',
    label: 'Profiles',
    title: 'Rich Profile',
    titleAccent: 'Personalization',
    description:
      'Build a profile that feels like you — photos, voice intros, videos, and verified badges that help the right people recognize you instantly.',
    highlights: [
      'Profile builder',
      'Photos & videos',
      'Voice intro',
      'Verified badges',
    ],
    ctaLabel: 'Create Your Profile',
    ctaTo: '/discover',
    screen: 'profile',
  },
  {
    reverse: false,
    index: '03',
    label: 'Messaging',
    title: 'Real-Time',
    titleAccent: 'Messaging',
    description:
      'Conversation that flows — typing indicators, read receipts, voice notes, and media sharing in a calm, premium chat experience.',
    highlights: [
      'Typing indicators',
      'Voice messages',
      'Read receipts',
      'Online status',
    ],
    ctaLabel: 'Start Chatting',
    ctaTo: '/discover',
    screen: 'chat',
  },
]
</script>

<template>
  <section
    ref="targetRef"
    id="features"
    class="features"
    :class="sectionClass"
    aria-labelledby="features-title"
  >
    <GradientBlob />
    <Sparkles />

    <header class="features__header">
      <p class="features__label">Premium Experience</p>
      <h2 id="features-title" class="features__title">Why Choose Saathi</h2>
      <p class="features__subtitle">Smart features designed for real connections</p>
    </header>

    <div class="features__list">
      <FeatureCard v-for="feature in features" :key="feature.index" v-bind="feature" />
    </div>
  </section>
</template>
