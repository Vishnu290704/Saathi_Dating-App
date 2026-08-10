<script setup>
const testimonials = [
  { quote: 'Premium changed how I date — fewer swipes, better conversations.', author: 'Priya M.', plan: 'Premium member' },
  { quote: 'The AI matching feels genuinely thoughtful, not random.', author: 'James K.', plan: 'Elite member' },
  { quote: 'Worth every rupee for the calm, curated experience.', author: 'Anya R.', plan: 'Premium member' },
]
</script>

<template>
  <section class="membership-section membership-testimonials" aria-labelledby="testimonials-title">
    <h2 id="testimonials-title" class="membership-testimonials__title">Loved by members</h2>
    <div class="membership-testimonials__grid">
      <blockquote v-for="t in testimonials" :key="t.author" class="membership-testimonial">
        <p class="membership-testimonial__quote">"{{ t.quote }}"</p>
        <footer>
          <cite class="membership-testimonial__author">{{ t.author }}</cite>
          <p class="membership-testimonial__plan">{{ t.plan }}</p>
        </footer>
      </blockquote>
    </div>
  </section>
</template>
