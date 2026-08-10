<script setup>
defineProps({
  label: { type: String, default: '' },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  modelValue: { type: Number, required: true },
  suffix: { type: String, default: '' },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div class="range-dual">
    <div class="range-dual__labels">
      <span>{{ label }}</span>
      <span>{{ modelValue }}{{ suffix }}</span>
    </div>
    <input
      type="range"
      :min="min"
      :max="max"
      :value="modelValue"
      @input="$emit('update:modelValue', Number($event.target.value))"
    />
  </div>
</template>
