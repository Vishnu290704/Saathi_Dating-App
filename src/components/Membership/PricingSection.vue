<script setup>
import PricingCard from './PricingCard.vue'

defineProps({
  plans: { type: Array, required: true },
  billing: { type: String, required: true },
  active: { type: Boolean, default: true },
})
</script>

<template>
  <section
    id="pricing-section"
    class="membership-section pricing-section"
    aria-labelledby="pricing-section-title"
  >
    <h2 id="pricing-section-title" class="sr-only">Choose your plan</h2>
    <div class="pricing-grid">
      <PricingCard
        v-for="(plan, index) in plans"
        :key="plan.id"
        :plan="plan"
        :index="index"
        :billing="billing"
        :active="active"
      />
    </div>
    <p class="pricing-section__note">All prices in INR. GST included where applicable.</p>
  </section>
</template>
