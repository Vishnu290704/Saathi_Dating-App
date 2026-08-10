<script setup>
import GlassCard from './GlassCard.vue'
import AnimatedIcon from './AnimatedIcon.vue'

defineProps({
  step: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
    validator: (v) => ['account', 'profile', 'match', 'chat'].includes(v),
  },
  index: {
    type: Number,
    required: true,
  },
  gradientIcon: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <article class="step-card" :class="`step-card--${index}`">
    <GlassCard :delay-index="index">
      <AnimatedIcon :variant="icon" :gradient="gradientIcon" />
      <p class="step-card__step">Step {{ step }}</p>
      <h3 class="step-card__title">{{ title }}</h3>
      <p class="step-card__desc">{{ description }}</p>
    </GlassCard>
  </article>
</template>
