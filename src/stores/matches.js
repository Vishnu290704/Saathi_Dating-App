import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const STORAGE_KEY = 'saathi_user_matches'

function loadMatches() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveMatches(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

export const useMatchesStore = defineStore('matches', () => {
  const sessionMatches = ref(loadMatches())

  const allMatches = computed(() => sessionMatches.value)

  const hasMatch = (profileId) =>
    sessionMatches.value.some((m) => m.profileId === profileId)

  /** Profile already liked the current user — mutual like on your like/super */
  const isMutualLike = (profile) => profile?.likedYou === true

  const createMatch = (profile) => {
    if (!profile?.id || hasMatch(profile.id)) return null

    const match = {
      id: `match-${Date.now()}`,
      profileId: profile.id,
      category: 'new',
      name: profile.name,
      age: profile.age,
      photo: profile.photos?.[0] ?? '',
      compatibility: profile.compatibility,
      lastActive: profile.online ? 'Online now' : 'Just matched',
      isFavorite: false,
      matchedAt: new Date().toISOString(),
      isNew: true,
    }

    sessionMatches.value = [match, ...sessionMatches.value]
    saveMatches(sessionMatches.value)
    return match
  }

  const removeMatch = (profileId) => {
    sessionMatches.value = sessionMatches.value.filter((m) => m.profileId !== profileId)
    saveMatches(sessionMatches.value)
  }

  return {
    sessionMatches,
    allMatches,
    hasMatch,
    isMutualLike,
    createMatch,
    removeMatch,
  }
})
