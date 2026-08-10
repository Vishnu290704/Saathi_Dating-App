<script setup>
import BackgroundGlow from './BackgroundGlow.vue'
import FloatingParticles from './FloatingParticles.vue'
import CursorGlow from './CursorGlow.vue'
import FloatingHearts from './FloatingHearts.vue'
import Sparkles from './Sparkles.vue'
import CTAButtons from './CTAButtons.vue'
import TrustBar from './TrustBar.vue'
import MouseParallax from './MouseParallax.vue'
import HeroImage from './HeroImage.vue'
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <BackgroundGlow />
    <FloatingParticles />
    <CursorGlow />

    <div class="hero__grid">
      <div class="hero__content">
        <div class="hero__badge">
          <span class="hero__badge-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          </span>
          Trusted by thousands of intentional daters
        </div>

        <h1 id="hero-title" class="hero__title">
          <span class="hero__title-line">Love that feels</span>
          <span class="hero__title-accent">quietly certain</span>
          <span class="hero__title-line">from the start</span>
        </h1>

        <p class="hero__desc">
          Saathi pairs refined AI matching with human intuition — so you spend less time swiping
          and more time meeting people who truly fit your life.
        </p>

        <CTAButtons />
        <TrustBar />
      </div>

      <div class="hero__visual">
        <MouseParallax>
          <HeroImage>
            <FloatingHearts />
            <Sparkles />
          </HeroImage>
        </MouseParallax>
      </div>
    </div>
  </section>
</template>
