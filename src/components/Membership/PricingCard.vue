<script setup>
import { computed } from 'vue'
import PremiumBadge from './PremiumBadge.vue'
import MouseTilt from './MouseTilt.vue'
import { formatINR } from '@/data/membershipPlans'

const props = defineProps({
  plan: { type: Object, required: true },
  index: { type: Number, required: true },
  billing: { type: String, default: 'monthly' },
  active: { type: Boolean, default: true },
})

const price = computed(() =>
  props.billing === 'yearly' ? props.plan.yearlyPrice : props.plan.monthlyPrice,
)

const applyMagnetic = (event) => {
  const el = event.currentTarget
  if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  const rect = el.getBoundingClientRect()
  const x = event.clientX - rect.left - rect.width / 2
  const y = event.clientY - rect.top - rect.height / 2
  el.style.transform = `translate3d(${x * 0.08}px, ${y * 0.14 - 2}px, 0)`
}

const resetMagnetic = (event) => {
  event.currentTarget.style.transform = ''
}
</script>

<template>
  <article
    class="pricing-card"
    :class="[
      `pricing-card--${index}`,
      { 'pricing-card--featured': plan.featured },
    ]"
  >
    <MouseTilt :enabled="active" :max-tilt="6" :max-shift="8">
      <div
        class="pricing-card__shell"
        :class="index > 0 ? `pricing-card__shell--d${index}` : undefined"
      >
        <div class="pricing-card__glow" aria-hidden="true" />
        <div class="pricing-card__shine" aria-hidden="true" />
        <div class="pricing-card__body">
          <PremiumBadge v-if="plan.featured" label="Most Popular" />

          <div>
            <h3 class="pricing-card__name">{{ plan.name }}</h3>
            <p class="pricing-card__tagline">{{ plan.tagline }}</p>
          </div>

          <div class="pricing-card__price">
            <span class="pricing-card__amount">{{ formatINR(price) }}</span>
            <span class="pricing-card__period">/ month</span>
          </div>

          <ul class="pricing-card__features">
            <li
              v-for="feature in plan.features"
              :key="feature.text"
              class="pricing-card__feature"
              :class="{ 'is-muted': !feature.included }"
            >
              <span class="pricing-card__feature-icon" aria-hidden="true">
                <svg v-if="feature.included" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </span>
              {{ feature.text }}
            </li>
          </ul>

          <button
            type="button"
            class="pricing-card__cta btn-ripple"
            :class="plan.featured ? 'pricing-card__cta--solid' : 'pricing-card__cta--outline'"
            @mousemove="applyMagnetic"
            @mouseleave="resetMagnetic"
          >
            Choose {{ plan.name }}
          </button>
        </div>
      </div>
    </MouseTilt>
  </article>
</template>
