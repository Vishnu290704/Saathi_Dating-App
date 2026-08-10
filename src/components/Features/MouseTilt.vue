<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  enabled: {
    type: Boolean,
    default: true,
  },
  maxTilt: {
    type: Number,
    default: 6,
  },
  maxShift: {
    type: Number,
    default: 6,
  },
})

const targetRef = ref(null)
const isHovering = ref(false)
const style = ref({
  transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0) scale(1)',
})

let rafId = 0
let currentX = 0
let currentY = 0
let targetX = 0
let targetY = 0
let active = false
let attached = false

const isFinePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches

const tick = () => {
  currentX += (targetX - currentX) * 0.12
  currentY += (targetY - currentY) * 0.12

  const rotateY = currentX * props.maxTilt
  const rotateX = -currentY * props.maxTilt
  const shiftX = currentX * props.maxShift
  const shiftY = currentY * props.maxShift
  const scale = isHovering.value ? 1.03 : 1

  style.value = {
    transform: `perspective(1200px) rotateX(${rotateX.toFixed(3)}deg) rotateY(${rotateY.toFixed(3)}deg) translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) scale(${scale})`,
  }

  if (
    Math.abs(targetX - currentX) > 0.001 ||
    Math.abs(targetY - currentY) > 0.001
  ) {
    rafId = requestAnimationFrame(tick)
  } else if (isHovering.value) {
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

const onMove = (event) => {
  if (!props.enabled || !isFinePointer() || !targetRef.value) return
  const rect = targetRef.value.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width - 0.5
  const y = (event.clientY - rect.top) / rect.height - 0.5
  targetX = Math.max(-0.5, Math.min(0.5, x)) * 2
  targetY = Math.max(-0.5, Math.min(0.5, y)) * 2
  start()
}

const onEnter = () => {
  isHovering.value = true
  start()
}

const onLeave = () => {
  isHovering.value = false
  targetX = 0
  targetY = 0
  start()
}

const bind = () => {
  const el = targetRef.value
  if (!el || attached || !isFinePointer()) return
  el.addEventListener('mousemove', onMove, { passive: true })
  el.addEventListener('mouseenter', onEnter, { passive: true })
  el.addEventListener('mouseleave', onLeave, { passive: true })
  attached = true
}

const unbind = () => {
  const el = targetRef.value
  if (!el || !attached) return
  el.removeEventListener('mousemove', onMove)
  el.removeEventListener('mouseenter', onEnter)
  el.removeEventListener('mouseleave', onLeave)
  attached = false
  cancelAnimationFrame(rafId)
  active = false
}

onMounted(bind)

watch(
  () => props.enabled,
  (enabled) => {
    if (!enabled) {
      targetX = 0
      targetY = 0
      isHovering.value = false
      start()
    }
  },
)

onUnmounted(unbind)
</script>

<template>
  <div
    ref="targetRef"
    class="phone-tilt"
    :class="{ 'is-hovering': isHovering }"
  >
    <div class="phone-tilt__inner" :style="style">
      <slot />
    </div>
  </div>
</template>
