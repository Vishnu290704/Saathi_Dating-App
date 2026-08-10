<script setup>
import { computed } from 'vue'
import PricingToggle from './PricingToggle.vue'
import { formatINR, yearlySavings } from '@/data/membershipPlans'

const props = defineProps({
  billing: { type: String, required: true },
})

defineEmits(['update:billing'])

const savingsHint = computed(() => {
  if (props.billing !== 'yearly') return null
  return `You save up to ${formatINR(yearlySavings(999))}/year on Premium`
})
</script>

<template>
  <header class="membership-hero">
    <span class="membership-hero__badge">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm2.7-2h8.6l.9-5.4-2.1 2.2L12 8l-3.1 2.8-2.1-2.2L7.7 14z" />
      </svg>
      Membership
    </span>

    <h1 class="membership-hero__title">
      Unlock
      <span class="membership-hero__title-accent">Premium Connections</span>
    </h1>

    <p class="membership-hero__desc">
      Upgrade your Saathi experience and meet genuine people with exclusive premium benefits.
    </p>

    <PricingToggle
      :model-value="billing"
      @update:model-value="$emit('update:billing', $event)"
    />

    <p v-if="savingsHint" class="membership-hero__savings">{{ savingsHint }}</p>
  </header>
</template>
