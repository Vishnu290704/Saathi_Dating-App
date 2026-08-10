<script setup>
import PhoneScreen from './PhoneScreen.vue'
import FloatingIcons from './FloatingIcons.vue'
import FloatingGlow from './FloatingGlow.vue'
import MouseTilt from './MouseTilt.vue'

defineProps({
  variant: {
    type: String,
    required: true,
    validator: (v) => ['match', 'profile', 'chat'].includes(v),
  },
  active: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div class="feature-card__reveal feature-card__reveal--phone">
    <MouseTilt :enabled="active">
      <FloatingGlow />
      <FloatingIcons :variant="variant" />

      <div class="phone-mockup">
        <div class="phone-mockup__glow" aria-hidden="true" />
        <div class="phone-mockup__shell">
          <div class="phone-mockup__frame">
            <div class="phone-mockup__notch" aria-hidden="true" />
            <div class="phone-mockup__reflection" aria-hidden="true" />
            <div class="phone-mockup__screen">
              <PhoneScreen :variant="variant" />
            </div>
          </div>
        </div>
      </div>
    </MouseTilt>
  </div>
</template>
