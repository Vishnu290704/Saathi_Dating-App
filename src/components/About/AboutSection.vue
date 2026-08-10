<script setup>
import { computed, watch, ref } from 'vue'
import { useInView } from '@/composables/useInView'
import AboutContent from './AboutContent.vue'
import OrbitAnimation from './OrbitAnimation.vue'
import GlowBackground from './GlowBackground.vue'
import MouseParallax from './MouseParallax.vue'

const { targetRef, isInView } = useInView({ threshold: 0.15, rootMargin: '60px 0px' })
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
    id="about"
    class="about"
    :class="sectionClass"
    aria-labelledby="about-title"
  >
    <GlowBackground />

    <div class="about__grid">
      <AboutContent />

      <div class="about-visual">
        <MouseParallax :enabled="isInView">
          <OrbitAnimation :active="isInView" />
        </MouseParallax>
      </div>
    </div>
  </section>
</template>
