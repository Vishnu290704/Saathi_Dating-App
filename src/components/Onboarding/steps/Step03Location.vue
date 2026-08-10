<script setup>
import { ref } from 'vue'
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { detectLocation } from '@/services/onboardingService'
import { indianCities } from '@/data/onboardingOptions'
import StepShell from '../StepShell.vue'

const { draft, canContinue, next, skip } = useOnboardingStore()
const loading = ref(false)
const query = ref(draft.value.location.city || '')

const filtered = () =>
  indianCities.filter((c) => c.toLowerCase().includes(query.value.toLowerCase()))

const useCurrent = async () => {
  loading.value = true
  const res = await detectLocation()
  loading.value = false
  if (res.ok) {
    draft.value.location = { mode: 'current', city: res.city, coords: res.coords }
    query.value = res.city
  }
}

const pickCity = (city) => {
  draft.value.location = { mode: 'manual', city, coords: null }
  query.value = city
}

const onSkip = () => {
  draft.value.location.mode = 'skip'
  skip()
}
</script>

<template>
  <StepShell
    title="Where are you based?"
    subtitle="We'll show you people nearby. Your exact location stays private."
    :can-continue="canContinue"
    :loading="loading"
    show-skip
    @continue="next"
    @skip="onSkip"
  >
    <button type="button" class="onboarding-btn onboarding-btn--primary" style="margin-bottom: 1rem" @click="useCurrent">
      Use current location
    </button>

    <div class="onboarding-field">
      <label for="city">Or choose a city</label>
      <input id="city" v-model="query" type="search" placeholder="Search city…" @input="draft.location.city = query" />
    </div>

    <div class="chip-group">
      <button
        v-for="city in filtered().slice(0, 8)"
        :key="city"
        type="button"
        class="chip-group__chip"
        :class="{ 'is-selected': draft.location.city === city }"
        @click="pickCity(city)"
      >
        {{ city }}
      </button>
    </div>
  </StepShell>
</template>
