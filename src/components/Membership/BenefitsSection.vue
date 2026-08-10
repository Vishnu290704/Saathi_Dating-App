<script setup>
import BenefitCard from './BenefitCard.vue'

const benefits = [
  { icon: 'heart', title: 'Unlimited Matches', description: 'Meet more people who align with your values without daily limits.' },
  { icon: 'ai', title: 'AI Recommendations', description: 'Smarter suggestions that learn from your preferences over time.' },
  { icon: 'boost', title: 'Priority Profile', description: 'Stand out to compatible members with elevated visibility.' },
  { icon: 'chat', title: 'Unlimited Chat', description: 'Message freely with read receipts and typing indicators.' },
  { icon: 'video', title: 'Video Calling', description: 'Connect face-to-face before meeting in person.' },
  { icon: 'shield', title: 'Verified Badge', description: 'Build trust instantly with a verified premium profile.' },
]
</script>

<template>
  <section class="membership-section membership-benefits" aria-labelledby="benefits-title">
    <header class="membership-benefits__header">
      <h2 id="benefits-title" class="membership-benefits__title">Premium Benefits</h2>
    </header>
    <div class="membership-benefits__grid">
      <BenefitCard v-for="b in benefits" :key="b.title" v-bind="b" />
    </div>
  </section>
</template>
