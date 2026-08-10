import { ref, watch, onUnmounted } from 'vue'

/**
 * Lightweight mouse parallax / tilt for a target element.
 * Uses rAF + transform only — no layout thrashing.
 */
export function useMouseParallax(options = {}) {
  const {
    maxTilt = 8,
    maxShift = 12,
    dampen = 0.12,
    enabled = true,
  } = options

  const targetRef = ref(null)
  const style = ref({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)',
  })

  let rafId = 0
  let currentX = 0
  let currentY = 0
  let targetX = 0
  let targetY = 0
  let active = false
  let boundEl = null

  const isFinePointer = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches

  const tick = () => {
    currentX += (targetX - currentX) * dampen
    currentY += (targetY - currentY) * dampen

    const rotateY = currentX * maxTilt
    const rotateX = -currentY * maxTilt
    const shiftX = currentX * maxShift
    const shiftY = currentY * maxShift

    style.value = {
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(3)}deg) rotateY(${rotateY.toFixed(3)}deg) translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0)`,
    }

    if (
      Math.abs(targetX - currentX) > 0.001 ||
      Math.abs(targetY - currentY) > 0.001
    ) {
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
    if (!enabled || !isFinePointer() || !boundEl) return

    const rect = boundEl.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5

    targetX = Math.max(-0.5, Math.min(0.5, x)) * 2
    targetY = Math.max(-0.5, Math.min(0.5, y)) * 2
    start()
  }

  const onLeave = () => {
    targetX = 0
    targetY = 0
    start()
  }

  const bind = (el) => {
    if (boundEl === el) return
    unbind()
    if (!el || !enabled) return
    boundEl = el
    el.addEventListener('mousemove', onMove, { passive: true })
    el.addEventListener('mouseleave', onLeave, { passive: true })
  }

  const unbind = () => {
    if (!boundEl) return
    boundEl.removeEventListener('mousemove', onMove)
    boundEl.removeEventListener('mouseleave', onLeave)
    boundEl = null
  }

  watch(targetRef, (el) => bind(el), { flush: 'post' })

  onUnmounted(() => {
    cancelAnimationFrame(rafId)
    unbind()
  })

  return { targetRef, style }
}
