<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  continueLabel: { type: String, default: 'Continue' },
  canContinue: { type: Boolean, default: false },
  showSkip: { type: Boolean, default: false },
  skipLabel: { type: String, default: 'Skip for now' },
  loading: { type: Boolean, default: false },
})

defineEmits(['continue', 'skip'])
</script>

<template>
  <section class="onboarding-step">
    <h1 class="onboarding-step__title">{{ title }}</h1>
    <p v-if="subtitle" class="onboarding-step__subtitle">{{ subtitle }}</p>
    <div class="onboarding-step__body">
      <slot />
    </div>
    <div class="onboarding-step__footer">
      <button
        type="button"
        class="onboarding-btn onboarding-btn--primary btn-ripple"
        :disabled="!canContinue || loading"
        @click="$emit('continue')"
      >
        {{ loading ? 'Please wait…' : continueLabel }}
      </button>
      <button
        v-if="showSkip"
        type="button"
        class="onboarding-btn onboarding-btn--ghost"
        @click="$emit('skip')"
      >
        {{ skipLabel }}
      </button>
    </div>
  </section>
</template>
