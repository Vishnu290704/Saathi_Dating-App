<script setup>
import { computed } from 'vue'

const props = defineProps({
  options: { type: Array, required: true },
  modelValue: { type: Array, default: () => [] },
  max: { type: Number, default: Infinity },
  asObjects: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const selected = computed(() => new Set(props.modelValue.map((v) => (typeof v === 'object' ? v.id : v))))

const toggle = (opt) => {
  const id = typeof opt === 'string' ? opt : opt.id
  const next = [...props.modelValue]
  const idx = next.findIndex((v) => (typeof v === 'object' ? v.id : v) === id)
  if (idx >= 0) {
    next.splice(idx, 1)
  } else if (next.length < props.max) {
    next.push(props.asObjects ? { ...opt } : id)
  }
  emit('update:modelValue', next)
}

const isSelected = (opt) => selected.value.has(typeof opt === 'string' ? opt : opt.id)
const label = (opt) => (typeof opt === 'string' ? opt : opt.label)
const disabled = (opt) => !isSelected(opt) && props.modelValue.length >= props.max
</script>

<template>
  <div class="chip-group" role="group">
    <button
      v-for="opt in options"
      :key="label(opt)"
      type="button"
      class="chip-group__chip"
      :class="{ 'is-selected': isSelected(opt) }"
      :disabled="disabled(opt)"
      @click="toggle(opt)"
    >
      {{ label(opt) }}
    </button>
  </div>
</template>
