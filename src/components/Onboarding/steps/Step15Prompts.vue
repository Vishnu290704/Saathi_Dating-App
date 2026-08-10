<script setup>
import { computed } from 'vue'
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { profilePrompts } from '@/data/onboardingOptions'
import StepShell from '../StepShell.vue'

const { draft, canContinue, next } = useOnboardingStore()

const selectedIds = computed(() => new Set(draft.value.prompts.map((p) => p.id)))

const togglePrompt = (opt) => {
  const idx = draft.value.prompts.findIndex((p) => p.id === opt.id)
  if (idx >= 0) {
    draft.value.prompts.splice(idx, 1)
  } else if (draft.value.prompts.length < 3) {
    draft.value.prompts.push({ id: opt.id, label: opt.label, answer: '' })
  }
}

const answerFor = (id) => draft.value.prompts.find((p) => p.id === id)
</script>

<template>
  <StepShell
    title="Profile prompts"
    subtitle="Choose 3 prompts and answer them — this is how conversations start."
    :can-continue="canContinue"
    @continue="next"
  >
    <p class="onboarding-field__hint" style="margin-bottom: 0.75rem">{{ draft.prompts.length }} / 3 selected</p>
    <div class="chip-group" style="margin-bottom: 1.25rem">
      <button
        v-for="opt in profilePrompts"
        :key="opt.id"
        type="button"
        class="chip-group__chip"
        :class="{ 'is-selected': selectedIds.has(opt.id) }"
        :disabled="!selectedIds.has(opt.id) && draft.prompts.length >= 3"
        @click="togglePrompt(opt)"
      >
        {{ opt.label }}
      </button>
    </div>
    <div v-for="p in draft.prompts" :key="p.id" class="onboarding-field">
      <label :for="`prompt-${p.id}`">{{ p.label }}</label>
      <textarea
        :id="`prompt-${p.id}`"
        v-model="answerFor(p.id).answer"
        rows="2"
        maxlength="200"
        placeholder="Your answer…"
      />
    </div>
  </StepShell>
</template>
