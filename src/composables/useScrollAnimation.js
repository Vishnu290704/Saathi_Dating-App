import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Throttled scroll helpers via rAF.
 * Provides scrolled state + IntersectionObserver reveal hooks.
 */
export function useScrollAnimation(threshold = 24) {
  const isScrolled = ref(false)
  const revealRefs = ref([])

  let ticking = false
  let observer = null

  const update = () => {
    isScrolled.value = window.scrollY > threshold
    ticking = false
  }

  const onScroll = () => {
    if (!ticking) {
      ticking = true
      requestAnimationFrame(update)
    }
  }

  const observe = (el) => {
    if (!el || !observer) return
    observer.observe(el)
  }

  const registerReveal = (el) => {
    if (!el) return
    revealRefs.value.push(el)
    observe(el)
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', onScroll, { passive: true })

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )

    revealRefs.value.forEach(observe)
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    observer?.disconnect()
  })

  return { isScrolled, registerReveal }
}
