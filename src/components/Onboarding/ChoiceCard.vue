<script setup>
defineProps({
  options: { type: Array, required: true },
  modelValue: { type: [String, Number], default: '' },
  columns: { type: Number, default: 1 },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div class="choice-grid" :class="{ 'choice-grid--2': columns === 2 }">
    <button
      v-for="opt in options"
      :key="opt.id"
      type="button"
      class="choice-card"
      :class="{ 'is-selected': modelValue === opt.id }"
      @click="$emit('update:modelValue', opt.id)"
    >
      <span class="choice-card__label">{{ opt.label }}</span>
      <span v-if="opt.desc" class="choice-card__desc">{{ opt.desc }}</span>
    </button>
  </div>
</template>
