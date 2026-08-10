import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import { useProfileStore } from '@/stores/profile'

/**
 * App-wide profile access. Primary photo is always photos[0] via the store.
 */
export function useProfile() {
  const store = useProfileStore()
  const {
    profile,
    hasProfile,
    isComplete,
    primaryPhoto,
    completionPercent,
    completionTips,
  } = storeToRefs(store)

  const displayName = computed(() => {
    const p = profile.value
    if (!p) return 'Member'
    return p.firstName || p.name?.split(' ')[0] || p.name || 'Member'
  })

  const fullName = computed(() => profile.value?.name || displayName.value)

  const shortBio = computed(() => {
    const bio = profile.value?.bio || ''
    if (bio.length <= 140) return bio
    return `${bio.slice(0, 137)}…`
  })

  const galleryPhotos = computed(() => (profile.value?.photos || []).slice(0, 6))

  const lookingForLabel = computed(() => {
    const g = profile.value?.relationshipGoal || ''
    if (!g) return '—'
    return g.length > 18 ? `${g.slice(0, 16)}…` : g
  })

  return {
    store,
    profile,
    hasProfile,
    isComplete,
    primaryPhoto,
    completionPercent,
    completionTips,
    displayName,
    fullName,
    shortBio,
    galleryPhotos,
    lookingForLabel,
    updateProfile: store.updateProfile,
    setPrimaryPhoto: store.setPrimaryPhoto,
    getProfile: store.getProfile,
  }
}
