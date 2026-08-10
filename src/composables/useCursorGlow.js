import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Soft radial glow that follows the pointer (desktop only).
 */
export function useCursorGlow() {
  const glowRef = ref(null)
  const visible = ref(false)

  let rafId = 0
  let currentX = 0
  let currentY = 0
  let targetX = 0
  let targetY = 0
  let running = false

  const isFinePointer = () =>
    window.matchMedia('(hover: hover) and (pointer: fine)').matches

  const tick = () => {
    currentX += (targetX - currentX) * 0.14
    currentY += (targetY - currentY) * 0.14

    if (glowRef.value) {
      glowRef.value.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate3d(-50%, -50%, 0)`
    }

    if (
      Math.abs(targetX - currentX) > 0.5 ||
      Math.abs(targetY - currentY) > 0.5
    ) {
      rafId = requestAnimationFrame(tick)
    } else {
      running = false
    }
  }

  const start = () => {
    if (!running) {
      running = true
      rafId = requestAnimationFrame(tick)
    }
  }

  const onMove = (event) => {
    if (!isFinePointer()) return
    targetX = event.clientX
    targetY = event.clientY
    visible.value = true
    start()
  }

  const onLeave = () => {
    visible.value = false
  }

  onMounted(() => {
    if (!isFinePointer()) return
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
  })

  onUnmounted(() => {
    window.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('mouseleave', onLeave)
    cancelAnimationFrame(rafId)
  })

  return { glowRef, visible }
}
