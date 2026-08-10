<script setup>
import { computed, watch, ref } from 'vue'
import { useInView } from '@/composables/useInView'
import GradientGlow from './GradientGlow.vue'
import FloatingSparkles from './FloatingSparkles.vue'
import FAQAccordion from './FAQAccordion.vue'

const { targetRef, isInView } = useInView({ threshold: 0.06, rootMargin: '80px 0px' })
const isRevealed = ref(false)

watch(isInView, (visible) => {
  if (visible) isRevealed.value = true
})

const sectionClass = computed(() => ({
  'is-in-view': isInView.value,
  'is-revealed': isRevealed.value,
}))
</script>

<template>
  <section
    ref="targetRef"
    id="faq"
    class="faq"
    :class="sectionClass"
    aria-labelledby="faq-title"
  >
    <GradientGlow />
    <FloatingSparkles />

    <div class="faq__inner">
      <header class="faq__header">
        <p class="faq__label">Frequently Asked Questions</p>
        <h2 id="faq-title" class="faq__title">Everything You Need to Know</h2>
        <p class="faq__subtitle">
          Find answers to the most common questions about Saathi, our AI-powered matching
          system, privacy, subscriptions, and safety.
        </p>
      </header>

      <FAQAccordion />
    </div>
  </section>
</template>
