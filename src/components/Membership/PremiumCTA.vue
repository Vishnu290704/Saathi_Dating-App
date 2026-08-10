<script setup>
import AnimatedButton from './AnimatedButton.vue'

const scrollToPricing = () => {
  const el = document.getElementById('pricing-section')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <section class="membership-section premium-cta" aria-labelledby="premium-cta-title">
    <h2 id="premium-cta-title" class="premium-cta__title">Ready for something real?</h2>
    <p class="premium-cta__desc">
      Join thousands of members who chose Premium for deeper matches and a calmer dating experience.
    </p>
    <AnimatedButton label="Start with Premium" variant="light" @click="scrollToPricing" />
  </section>
</template>
