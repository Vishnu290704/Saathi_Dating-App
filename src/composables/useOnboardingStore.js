import { ref, computed, watch } from 'vue'
import {
  TOTAL_STEPS,
  createEmptyDraft,
} from '@/data/onboardingOptions'

const STORAGE_KEY = 'saathi_onboarding_draft'

const step = ref(1)
const draft = ref(createEmptyDraft())
const hydrated = ref(false)

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      draft.value = { ...createEmptyDraft(), ...parsed.draft }
      step.value = Math.min(Math.max(parsed.step || 1, 1), TOTAL_STEPS)
    }
  } catch {
    /* ignore */
  }
  hydrated.value = true
}

function persist() {
  if (!hydrated.value) return
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ step: step.value, draft: draft.value }),
  )
}

load()

watch([step, draft], persist, { deep: true })

function calcAge(birthday) {
  if (!birthday) return 0
  const b = new Date(birthday)
  const t = new Date()
  let age = t.getFullYear() - b.getFullYear()
  const m = t.getMonth() - b.getMonth()
  if (m < 0 || (m === 0 && t.getDate() < b.getDate())) age -= 1
  return age
}

export function useOnboardingStore() {
  const progress = computed(() => ((step.value - 1) / (TOTAL_STEPS - 1)) * 100)

  const completionPercent = computed(() => {
    const d = draft.value
    let score = 0
    const checks = [
      d.phoneVerified || d.phone.number.length >= 8,
      d.notificationsAllowed !== null,
      d.location.city || d.location.mode === 'skip',
      d.firstName && d.birthday && calcAge(d.birthday) >= 18,
      d.gender,
      d.email || true,
      d.relationshipGoal,
      d.lifestyle.length > 0,
      d.experiences.length > 0,
      d.identity.length > 0,
      d.family.length > 0,
      d.selfGrowth.length > 0,
      d.photos.length >= 4,
      d.about.length >= 20,
      d.prompts.length === 3,
      d.interests.length >= 3,
      d.preferences.interestedIn.length > 0,
      true,
    ]
    checks.forEach((ok) => { if (ok) score += 1 })
    return Math.round((score / checks.length) * 100)
  })

  const age = computed(() => calcAge(draft.value.birthday))

  const validateStep = (n = step.value) => {
    const d = draft.value
    switch (n) {
      case 1:
        return d.phone.number.replace(/\D/g, '').length >= 8
      case 2:
        return d.notificationsAllowed !== null
      case 3:
        return Boolean(d.location.city) || d.location.mode === 'skip' || d.location.mode === 'current'
      case 4:
        return Boolean(d.firstName.trim()) && Boolean(d.lastName?.trim()) && age.value >= 18
      case 5:
        return Boolean(d.gender) && (d.gender !== 'custom' || d.genderCustom.trim())
      case 6:
        return !d.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)
      case 7:
        return Boolean(d.relationshipGoal)
      case 8:
        return d.lifestyle.length >= 1 && d.lifestyle.length <= 3
      case 9:
        return d.experiences.length >= 1 && d.experiences.length <= 3
      case 10:
        return d.identity.length >= 1
      case 11:
        return d.family.length >= 1
      case 12:
        return d.selfGrowth.length >= 1 && d.selfGrowth.length <= 3
      case 13:
        return d.photos.length >= 4 && d.photos.length <= 6
      case 14:
        return d.about.trim().length >= 20 && d.about.length <= 500
      case 15:
        return d.prompts.length === 3 && d.prompts.every((p) => p.answer?.trim())
      case 16:
        return d.interests.length >= 3 && d.interests.length <= 15
      case 17:
        return d.preferences.interestedIn.length > 0
      case 18:
        return true
      default:
        return true
    }
  }

  const canContinue = computed(() => validateStep(step.value))

  const setStep = (n) => {
    step.value = Math.min(Math.max(n, 1), TOTAL_STEPS)
  }

  const next = () => {
    if (step.value < TOTAL_STEPS && validateStep()) setStep(step.value + 1)
  }

  const back = () => {
    if (step.value > 1) setStep(step.value - 1)
  }

  const skip = () => {
    if (step.value === 2) draft.value.notificationsAllowed = false
    if (step.value === 3) draft.value.location = { ...draft.value.location, mode: 'skip', city: draft.value.location.city || '' }
    if (step.value === 6) draft.value.email = draft.value.email || ''
    if (step.value < TOTAL_STEPS) setStep(step.value + 1)
  }

  const saveLater = () => {
    persist()
  }

  const clear = () => {
    draft.value = createEmptyDraft()
    step.value = 1
    localStorage.removeItem(STORAGE_KEY)
  }

  const patch = (partial) => {
    draft.value = { ...draft.value, ...partial }
  }

  return {
    TOTAL_STEPS,
    step,
    draft,
    progress,
    completionPercent,
    age,
    canContinue,
    validateStep,
    setStep,
    next,
    back,
    skip,
    saveLater,
    clear,
    patch,
  }
}
