const delay = (ms = 500) => new Promise((r) => setTimeout(r, ms))

export async function saveOnboardingDraft(draft, step) {
  await delay(400)
  return { ok: true, step, savedAt: new Date().toISOString() }
}

export async function completeOnboarding(draft) {
  await delay(900)
  return {
    ok: true,
    profileId: 'new-user',
    completion: 100,
    message: 'Welcome to Saathi',
    profile: draft,
  }
}

export async function requestNotificationPermission() {
  await delay(300)
  if (typeof Notification !== 'undefined' && Notification.requestPermission) {
    const result = await Notification.requestPermission()
    return { ok: true, granted: result === 'granted' }
  }
  return { ok: true, granted: true }
}

export async function detectLocation() {
  await delay(800)
  return {
    ok: true,
    city: 'Chennai',
    coords: { lat: 13.0827, lng: 80.2707 },
  }
}

export async function generateBioSuggestions(context = {}) {
  await delay(600)
  const { bioSuggestions } = await import('@/data/onboardingOptions')
  return { ok: true, suggestions: bioSuggestions }
}

export async function scorePhotoQuality(_src) {
  await delay(200)
  return {
    ok: true,
    score: 72 + Math.floor(Math.random() * 28),
    tips: ['Good lighting', 'Clear face visibility'],
  }
}
