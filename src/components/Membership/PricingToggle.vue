<script setup>
defineProps({
  modelValue: {
    type: String,
    default: 'monthly',
    validator: (v) => ['monthly', 'yearly'].includes(v),
  },
})

const emit = defineEmits(['update:modelValue'])

const set = (value) => emit('update:modelValue', value)
</script>

<template>
  <div
    class="pricing-toggle"
    :class="{ 'is-yearly': modelValue === 'yearly' }"
    role="group"
    aria-label="Billing period"
  >
    <span class="pricing-toggle__indicator" aria-hidden="true" />
    <button
      type="button"
      class="pricing-toggle__btn"
      :class="{ 'is-active': modelValue === 'monthly' }"
      @click="set('monthly')"
    >
      Monthly
    </button>
    <button
      type="button"
      class="pricing-toggle__btn"
      :class="{ 'is-active': modelValue === 'yearly' }"
      @click="set('yearly')"
    >
      Yearly
      <span class="pricing-toggle__save">Save 20%</span>
    </button>
  </div>
</template>
