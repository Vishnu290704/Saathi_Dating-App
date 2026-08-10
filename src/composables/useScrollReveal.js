import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Reveals an element once when it enters the viewport.
 * Returns isRevealed (sticky true after first view) and isInView (current).
 */
export function useScrollReveal(options = {}) {
  const {
    threshold = 0.18,
    rootMargin = '0px 0px -8% 0px',
  } = options

  const targetRef = ref(null)
  const isInView = ref(false)
  const isRevealed = ref(false)

  let observer = null

  onMounted(() => {
    const el = targetRef.value
    if (!el) return

    observer = new IntersectionObserver(
      ([entry]) => {
        isInView.value = entry.isIntersecting
        if (entry.isIntersecting) {
          isRevealed.value = true
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(el)
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return { targetRef, isInView, isRevealed }
}
