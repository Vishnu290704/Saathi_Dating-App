<script setup>
import { computed, onMounted } from 'vue'
import { countries } from '@/data/onboardingOptions'

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({ country: 'IN', dial: '+91', number: '' }),
  },
})

const emit = defineEmits(['update:modelValue'])

const country = computed({
  get: () => props.modelValue.country,
  set: (code) => {
    const c = countries.find((x) => x.code === code) || countries[0]
    emit('update:modelValue', { ...props.modelValue, country: c.code, dial: c.dial })
  },
})

const number = computed({
  get: () => props.modelValue.number,
  set: (v) => emit('update:modelValue', { ...props.modelValue, number: v.replace(/[^\d\s-]/g, '') }),
})

onMounted(() => {
  const lang = navigator.language || ''
  if (lang.includes('en-US') || lang.includes('en-CA')) {
    const c = countries.find((x) => x.code === 'US')
    if (c && !props.modelValue.number) {
      emit('update:modelValue', { ...props.modelValue, country: c.code, dial: c.dial })
    }
  }
})
</script>

<template>
  <div class="phone-input">
    <div class="onboarding-field phone-input__country">
      <label for="ob-country">Country</label>
      <select id="ob-country" v-model="country">
        <option v-for="c in countries" :key="c.code" :value="c.code">
          {{ c.flag }} {{ c.dial }}
        </option>
      </select>
    </div>
    <div class="onboarding-field phone-input__number">
      <label for="ob-phone">Phone number</label>
      <input
        id="ob-phone"
        v-model="number"
        type="tel"
        inputmode="numeric"
        autocomplete="tel"
        placeholder="98765 43210"
      />
    </div>
  </div>
</template>
