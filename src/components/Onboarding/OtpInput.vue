<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  length: { type: Number, default: 6 },
})

const emit = defineEmits(['update:modelValue', 'complete'])

const digits = ref(Array.from({ length: props.length }, (_, i) => props.modelValue[i] || ''))
const inputs = ref([])

watch(() => props.modelValue, (v) => {
  digits.value = Array.from({ length: props.length }, (_, i) => v[i] || '')
})

const sync = () => {
  const code = digits.value.join('')
  emit('update:modelValue', code)
  if (code.length === props.length) emit('complete', code)
}

const onInput = (i, e) => {
  const val = e.target.value.replace(/\D/g, '').slice(-1)
  digits.value[i] = val
  sync()
  if (val && i < props.length - 1) {
    nextTick(() => inputs.value[i + 1]?.focus())
  }
}

const onKeydown = (i, e) => {
  if (e.key === 'Backspace' && !digits.value[i] && i > 0) {
    inputs.value[i - 1]?.focus()
  }
}

const onPaste = (e) => {
  e.preventDefault()
  const text = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, props.length)
  digits.value = Array.from({ length: props.length }, (_, i) => text[i] || '')
  sync()
}
</script>

<template>
  <div class="otp-input" @paste="onPaste">
    <input
      v-for="(_, i) in length"
      :key="i"
      :ref="(el) => { if (el) inputs[i] = el }"
      class="otp-input__box"
      type="text"
      inputmode="numeric"
      maxlength="1"
      :value="digits[i]"
      :aria-label="`Digit ${i + 1}`"
      @input="onInput(i, $event)"
      @keydown="onKeydown(i, $event)"
    />
  </div>
</template>
