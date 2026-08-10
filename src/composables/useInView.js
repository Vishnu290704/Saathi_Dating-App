import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Tracks whether an element is in the viewport.
 * Used to pause decorative animations when off-screen.
 */
export function useInView(options = {}) {
  const {
    threshold = 0.12,
    rootMargin = '80px 0px',
    once = false,
  } = options

  const targetRef = ref(null)
  const isInView = ref(false)

  let observer = null

  onMounted(() => {
    const el = targetRef.value
    if (!el) return

    observer = new IntersectionObserver(
      ([entry]) => {
        isInView.value = entry.isIntersecting
        if (once && entry.isIntersecting) {
          observer?.unobserve(el)
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(el)
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return { targetRef, isInView }
}
