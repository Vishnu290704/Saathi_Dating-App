<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  enabled: { type: Boolean, default: true },
  maxTilt: { type: Number, default: 5 },
  maxShift: { type: Number, default: 6 },
})

const targetRef = ref(null)
const style = ref({ transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)' })

let rafId = 0
let cx = 0
let cy = 0
let tx = 0
let ty = 0
let active = false
let attached = false

const isFine = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches

const tick = () => {
  cx += (tx - cx) * 0.1
  cy += (ty - cy) * 0.1
  style.value = {
    transform: `perspective(1200px) rotateX(${(-cy * props.maxTilt).toFixed(3)}deg) rotateY(${(cx * props.maxTilt).toFixed(3)}deg) translate3d(${(cx * props.maxShift).toFixed(2)}px, ${(cy * props.maxShift).toFixed(2)}px, 0)`,
  }
  if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
    rafId = requestAnimationFrame(tick)
  } else {
    active = false
  }
}

const start = () => {
  if (!active) {
    active = true
    rafId = requestAnimationFrame(tick)
  }
}

const onMove = (e) => {
  if (!props.enabled || !isFine() || !targetRef.value) return
  const r = targetRef.value.getBoundingClientRect()
  tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2))
  ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2))
  start()
}

const onLeave = () => {
  tx = 0
  ty = 0
  start()
}

onMounted(() => {
  const el = targetRef.value
  if (!el || !isFine()) return
  el.addEventListener('mousemove', onMove, { passive: true })
  el.addEventListener('mouseleave', onLeave, { passive: true })
  attached = true
})

onUnmounted(() => {
  const el = targetRef.value
  if (el && attached) {
    el.removeEventListener('mousemove', onMove)
    el.removeEventListener('mouseleave', onLeave)
  }
  cancelAnimationFrame(rafId)
})

watch(
  () => props.enabled,
  (v) => {
    if (!v) {
      tx = 0
      ty = 0
      start()
    }
  },
)
</script>

<template>
  <div ref="targetRef" class="pricing-card__tilt">
    <div class="pricing-card__tilt-inner" :style="style">
      <slot />
    </div>
  </div>
</template>
