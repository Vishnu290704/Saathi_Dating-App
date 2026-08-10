<script setup>
const items = [
  {
    q: 'Can I switch plans anytime?',
    a: 'Yes — upgrade or downgrade at any time. Changes take effect at the start of your next billing cycle.',
  },
  {
    q: 'Is there a free trial?',
    a: 'New members receive a 7-day Premium trial to explore all features before committing.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit cards, Apple Pay, and Google Pay. All transactions are encrypted.',
  },
]
</script>

<template>
  <section class="membership-section membership-faq" aria-labelledby="membership-faq-title">
    <header class="membership-benefits__header">
      <h2 id="membership-faq-title" class="membership-benefits__title">Membership FAQ</h2>
    </header>
    <div class="membership-faq__list">
      <article v-for="item in items" :key="item.q" class="membership-faq__item">
        <h3 class="membership-faq__q">{{ item.q }}</h3>
        <p class="membership-faq__a">{{ item.a }}</p>
      </article>
    </div>
  </section>
</template>
