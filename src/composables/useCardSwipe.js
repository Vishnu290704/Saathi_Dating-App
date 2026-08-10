import { ref, watch, onUnmounted } from 'vue'

const easeOut = (t) => 1 - (1 - t) ** 3

/**
 * Card drag — swipe right = like, left = pass. GPU transforms only.
 */
export function useCardSwipe(onSwipe) {
  const cardRef = ref(null)
  const style = ref({
    transform: 'translate3d(0, 0, 0) rotate(0deg) scale(1)',
    opacity: 1,
  })
  const dragX = ref(0)
  const isDragging = ref(false)

  let startX = 0
  let startY = 0
  let currentX = 0
  let currentY = 0
  let dragging = false
  let rafId = 0
  let animRaf = 0
  let boundEl = null

  const THRESHOLD = 110

  const apply = () => {
    const rotate = currentX * 0.045
    const scale = 1 + Math.min(0.03, Math.abs(currentX) / 3000)
    const opacity = Math.max(0.78, 1 - Math.abs(currentX) / 480)
    dragX.value = currentX
    style.value = {
      transform: `translate3d(${currentX}px, ${currentY}px, 0) rotate(${rotate}deg) scale(${scale})`,
      opacity,
      transition: 'none',
    }
  }

  const cancelAnim = () => {
    if (animRaf) cancelAnimationFrame(animRaf)
    animRaf = 0
  }

  const animateTo = (tx, ty, duration, onDone) => {
    cancelAnim()
    const fromX = currentX
    const fromY = currentY
    const start = performance.now()

    const frame = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const e = easeOut(t)
      currentX = fromX + (tx - fromX) * e
      currentY = fromY + (ty - fromY) * e
      apply()
      if (t < 1) {
        animRaf = requestAnimationFrame(frame)
      } else {
        currentX = tx
        currentY = ty
        apply()
        animRaf = 0
        onDone?.()
      }
    }
    animRaf = requestAnimationFrame(frame)
  }

  const onPointerDown = (e) => {
    if (!boundEl) return
    if (e.target?.closest?.('button, a, input, .photo-hit')) return
    cancelAnim()
    dragging = true
    isDragging.value = true
    startX = e.clientX - currentX
    startY = e.clientY - currentY
    boundEl.classList.add('is-dragging')
    boundEl.setPointerCapture?.(e.pointerId)
  }

  const onPointerMove = (e) => {
    if (!dragging) return
    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        currentX = e.clientX - startX
        currentY = (e.clientY - startY) * 0.32
        apply()
        rafId = 0
      })
    }
  }

  const reset = () => {
    cancelAnim()
    currentX = 0
    currentY = 0
    dragX.value = 0
    isDragging.value = false
    style.value = {
      transform: 'translate3d(0, 0, 0) rotate(0deg) scale(1)',
      opacity: 1,
      transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease',
    }
    boundEl?.classList.remove('is-dragging')
  }

  const onPointerUp = () => {
    if (!dragging) return
    dragging = false
    isDragging.value = false
    boundEl?.classList.remove('is-dragging')

    if (currentX > THRESHOLD) {
      onSwipe?.('like')
    } else if (currentX < -THRESHOLD) {
      onSwipe?.('skip')
    } else if (currentY < -THRESHOLD) {
      onSwipe?.('super')
    } else {
      animateTo(0, 0, 320, () => {
        currentX = 0
        currentY = 0
        dragX.value = 0
        style.value = {
          ...style.value,
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease',
        }
      })
    }
  }

  const bind = (el) => {
    if (boundEl === el) return
    unbind()
    if (!el) return
    boundEl = el
    el.addEventListener('pointerdown', onPointerDown)
    el.addEventListener('pointermove', onPointerMove, { passive: true })
    el.addEventListener('pointerup', onPointerUp)
    el.addEventListener('pointercancel', onPointerUp)
  }

  const unbind = () => {
    if (!boundEl) return
    boundEl.removeEventListener('pointerdown', onPointerDown)
    boundEl.removeEventListener('pointermove', onPointerMove)
    boundEl.removeEventListener('pointerup', onPointerUp)
    boundEl.removeEventListener('pointercancel', onPointerUp)
    boundEl.classList.remove('is-dragging')
    boundEl = null
  }

  watch(cardRef, (el) => bind(el), { flush: 'post' })

  onUnmounted(() => {
    cancelAnimationFrame(rafId)
    cancelAnim()
    unbind()
  })

  return { cardRef, style, dragX, isDragging, reset }
}
