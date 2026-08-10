<script setup>
import { computed } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import PhoneMockup from './PhoneMockup.vue'
import CTAButton from './CTAButton.vue'

const props = defineProps({
  reverse: {
    type: Boolean,
    default: false,
  },
  index: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  titleAccent: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    required: true,
  },
  highlights: {
    type: Array,
    default: () => [],
  },
  ctaLabel: {
    type: String,
    required: true,
  },
  ctaTo: {
    type: String,
    required: true,
  },
  screen: {
    type: String,
    required: true,
    validator: (v) => ['match', 'profile', 'chat'].includes(v),
  },
})

const { targetRef, isInView, isRevealed } = useScrollReveal({
  threshold: 0.18,
  rootMargin: '0px 0px -8% 0px',
})

const cardClass = computed(() => ({
  'feature-card--reverse': props.reverse,
  'is-revealed': isRevealed.value,
  'is-in-view': isInView.value,
}))
</script>

<template>
  <article ref="targetRef" class="feature-card" :class="cardClass">
    <div class="feature-card__phone-wrap">
      <PhoneMockup :variant="screen" :active="isInView && isRevealed" />
    </div>

    <div class="feature-card__content">
      <p class="feature-card__index feature-card__reveal feature-card__reveal--label">
        {{ index }} · {{ label }}
      </p>

      <h3 class="feature-card__title feature-card__reveal feature-card__reveal--title">
        {{ title }}
        <span v-if="titleAccent" class="feature-card__title-accent">{{ titleAccent }}</span>
      </h3>

      <p class="feature-card__desc feature-card__reveal feature-card__reveal--desc">
        {{ description }}
      </p>

      <ul
        v-if="highlights.length"
        class="feature-card__highlights feature-card__reveal feature-card__reveal--highlights"
        aria-label="Feature highlights"
      >
        <li v-for="item in highlights" :key="item" class="feature-card__pill">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          {{ item }}
        </li>
      </ul>

      <CTAButton :to="ctaTo" :label="ctaLabel" />
    </div>
  </article>
</template>
