import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const PROFILE_KEY = 'saathi_profile'
const DUMMY_IDS = new Set(['vishnu-28'])

export function emptyProfile() {
  return {
    id: null,
    firstName: '',
    lastName: '',
    name: '',
    age: null,
    birthday: '',
    gender: '',
    lookingFor: [],
    relationshipGoal: '',
    bio: '',
    height: '',
    religion: '',
    languages: [],
    education: '',
    occupation: '',
    location: '',
    interests: [],
    lifestyle: '',
    smoking: '',
    drinking: '',
    zodiac: '',
    kids: '',
    photos: [],
    avatar: '',
    voiceIntroUrl: '',
    voiceDuration: '0:30',
    anthem: null,
    prompts: [],
    online: true,
    verified: false,
    premium: false,
    completion: 0,
    completed: false,
    social: { instagram: '', spotify: '' },
    privacy: { showOnline: true, showDistance: true, showAge: true },
  }
}

function normalizePhotos(photos = []) {
  return (photos || []).filter(Boolean).slice(0, 6)
}

/** Single source of truth: photos[0] is always the primary image */
export function withPrimaryPhoto(data) {
  const photos = normalizePhotos(data.photos)
  const primary = photos[0] || ''
  return {
    ...data,
    photos,
    avatar: primary,
  }
}

function readProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed?.id && DUMMY_IDS.has(parsed.id)) {
      localStorage.removeItem(PROFILE_KEY)
      return null
    }
    if (parsed && !parsed.completed) return null
    return withPrimaryPhoto(parsed)
  } catch {
    localStorage.removeItem(PROFILE_KEY)
    return null
  }
}

function calcAge(birthday) {
  if (!birthday) return null
  const b = new Date(birthday)
  const t = new Date()
  let age = t.getFullYear() - b.getFullYear()
  const m = t.getMonth() - b.getMonth()
  if (m < 0 || (m === 0 && t.getDate() < b.getDate())) age -= 1
  return age
}

export function computeCompletion(p) {
  if (!p) return { percent: 0, tips: ['Complete onboarding to create your profile'] }
  const checks = [
    { ok: (p.photos?.length || 0) >= 4, tip: 'Add at least 4 photos' },
    { ok: (p.photos?.length || 0) >= 6, tip: 'Add more photos (up to 6)' },
    { ok: Boolean(p.bio && p.bio.length >= 40), tip: 'Complete your bio' },
    { ok: (p.interests?.length || 0) >= 5, tip: 'Add more interests' },
    { ok: Boolean(p.height), tip: 'Add your height' },
    { ok: Boolean(p.education), tip: 'Add education' },
    { ok: Boolean(p.occupation), tip: 'Add occupation' },
    { ok: Boolean(p.religion), tip: 'Add religion' },
    { ok: (p.languages?.length || 0) >= 1, tip: 'Add languages' },
    { ok: Boolean(p.relationshipGoal), tip: 'Set relationship goal' },
    { ok: Boolean(p.verified), tip: 'Verify your account' },
    { ok: Boolean(p.voiceIntroUrl || p.voiceDuration), tip: 'Add a voice intro' },
  ]
  const done = checks.filter((c) => c.ok).length
  const percent = Math.round((done / checks.length) * 100)
  const tips = checks.filter((c) => !c.ok).map((c) => c.tip).slice(0, 4)
  return { percent, tips }
}

export function mapOnboardingToProfile(draft, userId) {
  const age = calcAge(draft.birthday)
  const name = [draft.firstName, draft.lastName].filter(Boolean).join(' ').trim() || draft.firstName
  const photos = normalizePhotos(draft.photos)
  const primary = photos[0] || ''
  const base = {
    ...emptyProfile(),
    id: userId || `user-${Date.now()}`,
    firstName: draft.firstName || '',
    lastName: draft.lastName || '',
    name,
    age,
    birthday: draft.birthday || '',
    gender: draft.genderCustom || draft.gender || '',
    lookingFor: draft.preferences?.interestedIn || [],
    relationshipGoal: draft.relationshipGoal || '',
    bio: draft.about || '',
    height: '',
    religion: '',
    languages: [],
    education: '',
    occupation: '',
    location: draft.location?.city || '',
    interests: draft.interests || [],
    lifestyle: Array.isArray(draft.lifestyle) ? draft.lifestyle.join(' · ') : (draft.lifestyle || ''),
    photos,
    avatar: primary,
    voiceIntroUrl: '',
    voiceDuration: '0:30',
    prompts: draft.prompts || [],
    preferences: draft.preferences || {},
    experiences: draft.experiences || [],
    identity: draft.identity || [],
    family: draft.family || [],
    selfGrowth: draft.selfGrowth || [],
    phone: draft.phone || null,
    email: draft.email || '',
    online: true,
    verified: Boolean(draft.phoneVerified),
    premium: false,
    completed: true,
    social: { instagram: '', spotify: '' },
    privacy: { showOnline: true, showDistance: true, showAge: true },
  }
  const { percent } = computeCompletion(base)
  return { ...base, completion: percent }
}

export const useProfileStore = defineStore('profile', () => {
  const profile = ref(readProfile())

  const hasProfile = computed(() => Boolean(profile.value?.id && profile.value?.completed))
  const isComplete = computed(() => Boolean(profile.value?.completed))

  /** Always photos[0] — never a separate hardcoded avatar */
  const primaryPhoto = computed(() => {
    const p = profile.value
    if (!p) return ''
    return p.photos?.[0] || p.avatar || ''
  })

  const completionInfo = computed(() => computeCompletion(profile.value))
  const completionPercent = computed(() => completionInfo.value.percent)
  const completionTips = computed(() => completionInfo.value.tips)

  function persist() {
    if (!profile.value?.completed) {
      localStorage.removeItem(PROFILE_KEY)
      return
    }
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile.value))
  }

  function setProfile(data) {
    const normalized = withPrimaryPhoto({ ...emptyProfile(), ...data, completed: true })
    const { percent } = computeCompletion(normalized)
    profile.value = { ...normalized, completion: percent }
    persist()
  }

  function updateProfile(partial) {
    const merged = {
      ...(profile.value || emptyProfile()),
      ...partial,
    }
    if (partial.photos) {
      merged.photos = normalizePhotos(partial.photos)
    }
    const normalized = withPrimaryPhoto(merged)
    const { percent } = computeCompletion(normalized)
    profile.value = { ...normalized, completion: percent, completed: true }
    persist()
    return { ...profile.value }
  }

  function setPrimaryPhoto(index) {
    if (!profile.value?.photos?.length) return
    const photos = [...profile.value.photos]
    if (index < 0 || index >= photos.length || index === 0) return
    const [photo] = photos.splice(index, 1)
    photos.unshift(photo)
    updateProfile({ photos })
  }

  function clearProfile() {
    profile.value = null
    localStorage.removeItem(PROFILE_KEY)
  }

  function getProfile() {
    return profile.value ? { ...profile.value } : null
  }

  return {
    profile,
    hasProfile,
    isComplete,
    primaryPhoto,
    completionPercent,
    completionTips,
    setProfile,
    updateProfile,
    setPrimaryPhoto,
    clearProfile,
    getProfile,
    emptyProfile,
  }
})

export function purgeLegacyProfileData() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw)
    if (parsed?.id && DUMMY_IDS.has(parsed.id)) {
      localStorage.removeItem(PROFILE_KEY)
    }
  } catch {
    localStorage.removeItem(PROFILE_KEY)
  }
}
