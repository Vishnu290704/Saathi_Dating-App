import { discoverProfiles } from '@/data/discoverProfiles'
import { useProfileStore } from '@/stores/profile'
import { useAuthStore } from '@/stores/auth'

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms))

export async function getProfileById(id) {
  await delay(200)
  const profileStore = useProfileStore()
  if (profileStore.profile?.id === id) {
    return { ...profileStore.profile }
  }
  const profile = discoverProfiles.find((p) => p.id === id)
  if (!profile) return null
  const mine = profileStore.profile
  const common = mine?.interests?.length
    ? profile.interests.filter((i) => mine.interests.includes(i))
    : profile.interests.slice(0, 3)
  return { ...profile, commonInterests: common }
}

export async function getCurrentUser() {
  await delay(150)
  const profileStore = useProfileStore()
  if (!profileStore.hasProfile) return null
  return profileStore.getProfile()
}

export async function getMyProfile() {
  return getCurrentUser()
}

export async function hasCompletedProfile() {
  await delay(100)
  return useProfileStore().isComplete
}

export async function updateProfile(data) {
  await delay(400)
  const profileStore = useProfileStore()
  if (!profileStore.hasProfile) {
    throw new Error('No profile to update')
  }
  return profileStore.updateProfile(data)
}

export async function createProfileFromOnboarding(draft) {
  await delay(500)
  const auth = useAuthStore()
  const profileStore = useProfileStore()
  const { mapOnboardingToProfile } = await import('@/stores/profile')
  const mapped = mapOnboardingToProfile(draft, auth.userId)
  profileStore.setProfile(mapped)
  return { ok: true, profile: profileStore.getProfile() }
}

export async function deleteMyProfile() {
  await delay(200)
  useProfileStore().clearProfile()
  return { ok: true }
}
