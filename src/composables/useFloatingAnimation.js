import { computed } from 'vue'

/**
 * Declarative floating / particle / sparkle configs.
 * Prefer CSS animations; this only builds style objects.
 */
export function useFloatingAnimation() {
  const hearts = computed(() =>
    [
      { left: '12%', size: 14, delay: '0s', duration: '7s' },
      { left: '28%', size: 10, delay: '1.4s', duration: '8.5s' },
      { left: '48%', size: 16, delay: '2.8s', duration: '6.8s' },
      { left: '66%', size: 11, delay: '0.9s', duration: '9s' },
      { left: '82%', size: 13, delay: '3.6s', duration: '7.6s' },
    ].map((h) => ({
      ...h,
      style: {
        left: h.left,
        width: `${h.size}px`,
        height: `${h.size}px`,
        animationDelay: h.delay,
        animationDuration: h.duration,
      },
    })),
  )

  const sparkles = computed(() =>
    [
      { top: '8%', left: '78%', size: 14, delay: '0s', duration: '3.2s' },
      { top: '22%', left: '6%', size: 10, delay: '0.8s', duration: '4s' },
      { top: '68%', left: '88%', size: 12, delay: '1.6s', duration: '3.6s' },
      { top: '40%', left: '92%', size: 8, delay: '2.2s', duration: '4.4s' },
      { top: '14%', left: '42%', size: 9, delay: '1.1s', duration: '3.8s' },
    ].map((s) => ({
      ...s,
      style: {
        top: s.top,
        left: s.left,
        width: `${s.size}px`,
        height: `${s.size}px`,
        animationDelay: s.delay,
        animationDuration: s.duration,
      },
    })),
  )

  const particles = computed(() =>
    Array.from({ length: 10 }, (_, i) => {
      const left = 8 + ((i * 97) % 84)
      const delay = (i * 0.7) % 6
      const duration = 8 + (i % 5)
      const size = 3 + (i % 4)
      return {
        id: i,
        style: {
          left: `${left}%`,
          bottom: `${(i * 13) % 40}%`,
          width: `${size}px`,
          height: `${size}px`,
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
          opacity: 0.35 + (i % 3) * 0.1,
        },
      }
    }),
  )

  return { hearts, sparkles, particles }
}
