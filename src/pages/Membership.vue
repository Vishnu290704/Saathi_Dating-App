<script setup>
import { computed, watch, ref, onMounted, onUnmounted } from 'vue'
import { useInView } from '@/composables/useInView'
import { membershipPlans } from '@/data/membershipPlans'
import GlowBackground from '@/components/Membership/GlowBackground.vue'
import FloatingParticles from '@/components/Membership/FloatingParticles.vue'
import Sparkles from '@/components/Membership/Sparkles.vue'
import MembershipHero from '@/components/Membership/MembershipHero.vue'
import PricingSection from '@/components/Membership/PricingSection.vue'
import BenefitsSection from '@/components/Membership/BenefitsSection.vue'
import ComparePlansTable from '@/components/Membership/ComparePlansTable.vue'
import Testimonials from '@/components/Membership/Testimonials.vue'
import PremiumCTA from '@/components/Membership/PremiumCTA.vue'
import MembershipFAQ from '@/components/Membership/MembershipFAQ.vue'

const billing = ref('monthly')
const { targetRef, isInView } = useInView({ threshold: 0.06, rootMargin: '60px 0px' })
const isRevealed = ref(false)

watch(isInView, (v) => {
  if (v) isRevealed.value = true
})

const pageClass = computed(() => ({
  'is-in-view': isInView.value,
  'is-revealed': isRevealed.value,
}))

let visibilityHandler = null
onMounted(() => {
  visibilityHandler = () => {
    if (document.hidden && targetRef.value) {
      targetRef.value.classList.remove('is-in-view')
    } else if (!document.hidden && isInView.value) {
      targetRef.value?.classList.add('is-in-view')
    }
  }
  document.addEventListener('visibilitychange', visibilityHandler, { passive: true })
})

onUnmounted(() => {
  document.removeEventListener('visibilitychange', visibilityHandler)
})
</script>

<template>
  <div ref="targetRef" class="membership-page" :class="pageClass">
    <GlowBackground />
    <FloatingParticles />
    <Sparkles />

    <div class="membership-page__content">
      <section class="membership-section membership-section--hero">
        <MembershipHero :billing="billing" @update:billing="billing = $event" />
      </section>

      <PricingSection :plans="membershipPlans" :billing="billing" :active="isInView" />

      <BenefitsSection />

      <ComparePlansTable />

      <Testimonials />

      <PremiumCTA />

      <MembershipFAQ />
    </div>
  </div>
</template>

<style>
@import '@/styles/Membership.css';
</style>
