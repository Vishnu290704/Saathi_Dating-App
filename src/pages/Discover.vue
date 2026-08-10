<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import DiscoverLayout from '@/components/Discover/DiscoverLayout.vue'
import StayDiscoverCard from '@/components/Discover/StayDiscoverCard.vue'
import MatchModal from '@/components/Discover/MatchModal.vue'
import FilterDrawer from '@/components/Filters/FilterDrawer.vue'
import { useDiscoverStore } from '@/composables/useDiscoverStore'
import { useCardSwipe } from '@/composables/useCardSwipe'
import { useProfile } from '@/composables/useProfile'
import { useMatchesStore } from '@/stores/matches'
import { mapToStayProfile } from '@/utils/stayProfile'

const { filteredProfiles, applyFilters } = useDiscoverStore()
const matchesStore = useMatchesStore()
const { primaryPhoto } = useProfile()

const queue = ref([])
const history = ref([])
const photoIndex = ref(0)
const exitDir = ref(null)
const isAnimating = ref(false)
const filterOpen = ref(false)
const matchModalOpen = ref(false)
const matchModalProfile = ref(null)
const cardEl = ref(null)

const stayQueue = computed(() => queue.value.map(mapToStayProfile).filter(Boolean))
const current = computed(() => stayQueue.value[0] ?? null)

const refill = () => {
  queue.value = [...filteredProfiles.value]
  photoIndex.value = 0
  exitDir.value = null
}

watch(filteredProfiles, () => {
  refill()
  resetSwipe()
  bindCard()
}, { deep: true })

const EXIT_MS = { skip: 380, like: 400, super: 450 }

const advance = (action) => {
  if (!queue.value.length || isAnimating.value) return

  const removed = queue.value[0]
  isAnimating.value = true
  exitDir.value = action === 'skip' ? 'left' : action === 'super' ? 'up' : 'right'
  photoIndex.value = 0

  let matched = null
  if ((action === 'like' || action === 'super') && matchesStore.isMutualLike(removed)) {
    matchesStore.createMatch(removed)
    matched = mapToStayProfile(removed)
  }

  const delay = EXIT_MS[action] ?? 380

  setTimeout(() => {
    queue.value.shift()
    history.value.push({ profile: removed, action })
    exitDir.value = null
    isAnimating.value = false
    resetSwipe()
    bindCard()

    if (matched) {
      matchModalProfile.value = matched
      matchModalOpen.value = true
    }
  }, delay)
}

const handleSwipe = (direction) => {
  if (isAnimating.value) return
  if (direction === 'like' || direction === 'super') advance(direction === 'super' ? 'super' : 'like')
  else if (direction === 'skip') advance('skip')
}

const { cardRef, style: swipeStyle, dragX, isDragging, reset: resetSwipe } = useCardSwipe(handleSwipe)

const likeOpacity = computed(() => Math.min(1, Math.max(0, (dragX.value - 40) / 100)))
const nopeOpacity = computed(() => Math.min(1, Math.max(0, (-dragX.value - 40) / 100)))

const cardStyle = computed(() => {
  const spring = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease'

  if (exitDir.value === 'left') {
    return {
      transform: 'translate3d(-120vw, 0, 0) rotate(-18deg) scale(0.92)',
      opacity: 0,
      transition: spring,
    }
  }
  if (exitDir.value === 'right') {
    return {
      transform: 'translate3d(120vw, 0, 0) rotate(18deg) scale(1.02)',
      opacity: 0,
      transition: spring,
    }
  }
  if (exitDir.value === 'up') {
    return {
      transform: 'translate3d(0, -120vh, 0) rotate(4deg) scale(1.05)',
      opacity: 0,
      transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease',
    }
  }

  return {
    ...swipeStyle.value,
    transition: isDragging.value || isAnimating.value
      ? swipeStyle.value.transition
      : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease',
  }
})

const bindCard = async () => {
  await nextTick()
  cardRef.value = cardEl.value
}

watch(current, () => {
  photoIndex.value = 0
  resetSwipe()
  bindCard()
})

const onUndo = () => {
  if (isAnimating.value) return
  const last = history.value.pop()
  if (!last) return
  queue.value.unshift(last.profile)
  photoIndex.value = 0
  resetSwipe()
  bindCard()
}

const onPass = () => advance('skip')
const onLike = () => advance('like')
const onSuper = () => advance('super')

const onPrevPhoto = () => {
  if (!current.value) return
  photoIndex.value = Math.max(0, photoIndex.value - 1)
}

const onNextPhoto = () => {
  if (!current.value) return
  photoIndex.value = Math.min(current.value.photos.length - 1, photoIndex.value + 1)
}

const onReport = () => {
  window.alert('Block & report — connect your moderation API here.')
}

const resetView = () => {
  history.value = []
  refill()
  resetSwipe()
  bindCard()
}

const onFilterApply = (filters) => {
  applyFilters(filters)
}

const closeMatchModal = () => {
  matchModalOpen.value = false
  matchModalProfile.value = null
}

const onKey = (e) => {
  if (filterOpen.value || matchModalOpen.value) return
  if (e.key === 'ArrowRight') onLike()
  if (e.key === 'ArrowLeft') onPass()
  if (e.key === 'ArrowDown') onUndo()
  if (e.key === 'ArrowUp') onSuper()
}

onMounted(() => {
  refill()
  bindCard()
  window.addEventListener('keydown', onKey)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <DiscoverLayout>
    <div class="stay-discover discover-page stay-discover--app">
      <header class="discover-topbar">
        <button type="button" class="filters-only-btn" @click="filterOpen = true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
          </svg>
          Filters
        </button>
        <span class="logo">Saath<span>i</span></span>
        <div class="discover-topbar-spacer" />
      </header>

      <div class="discover-stage">
        <Transition name="stay-card" mode="out-in">
          <div v-if="!current" key="empty" class="discover-empty">
            <h2>You're all caught up</h2>
            <p>Widen filters or check back soon.</p>
            <button type="button" class="reset-btn" @click="resetView">Reset view</button>
          </div>
          <div
            v-else
            :key="current.id"
            ref="cardEl"
            class="stay-card-wrap"
            :class="{ 'is-dragging': isDragging }"
            :style="cardStyle"
          >
            <StayDiscoverCard
              :profile="current"
              :photo-index="photoIndex"
              :like-opacity="likeOpacity"
              :nope-opacity="nopeOpacity"
              @prev-photo="onPrevPhoto"
              @next-photo="onNextPhoto"
              @report="onReport"
            />
          </div>
        </Transition>
      </div>

      <div v-if="current" class="discover-actions discover-actions--fixed">
        <button type="button" class="action-btn undo" aria-label="Undo" @click="onUndo">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
        </button>
        <button type="button" class="action-btn pass" aria-label="Not interested" @click="onPass">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>
        <button type="button" class="action-btn super" aria-label="Super like" @click="onSuper">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" /></svg>
        </button>
        <button type="button" class="action-btn like" aria-label="Like" @click="onLike">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><path d="M20 6L9 17l-5-5" /></svg>
        </button>
      </div>

      <div class="discover-footer-hints" aria-hidden="true">
        <div class="key-hints">
          <span title="Not interested">←</span>
          <span title="Super like">↑</span>
          <span title="Undo">↓</span>
          <span title="Like">→</span>
        </div>
      </div>
    </div>

    <MatchModal
      :open="matchModalOpen"
      :profile="matchModalProfile"
      :user-photo="primaryPhoto"
      @close="closeMatchModal"
      @keep-swiping="closeMatchModal"
    />

    <FilterDrawer v-model:open="filterOpen" @apply="onFilterApply" />
  </DiscoverLayout>
</template>

<style>
@import '@/styles/StayDiscover.css';
@import '@/styles/FilterDrawer.css';

.stay-discover--app.discover-page {
  min-height: 0;
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: transparent;
  position: relative;
  z-index: 1;
}

.stay-discover--app .discover-stage {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

@media (max-width: 900px) {
  .stay-discover--app {
    --stay-bottom-nav: 72px;
    padding-bottom: 0;
    height: 100dvh;
    max-height: 100dvh;
  }

  .stay-discover--app .discover-stage {
    flex: 1;
    padding: 0 0.5rem;
    justify-content: stretch;
  }
}
</style>
