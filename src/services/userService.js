import { useAuthStore } from '@/stores/auth'
import { useProfileStore } from '@/stores/profile'
import { logoutApi } from '@/services/authService'

const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms))

export async function getSessionUser() {
  await delay(100)
  const auth = useAuthStore()
  if (!auth.isAuthenticated) return null
  return {
    id: auth.userId,
    phone: auth.phone,
    email: auth.email,
  }
}

export async function resolvePostAuthDestination() {
  await delay(100)
  const auth = useAuthStore()
  const profile = useProfileStore()
  if (!auth.isAuthenticated) return { name: 'login' }
  if (!profile.isComplete) return { name: 'onboarding', params: { step: '1' } }
  return { name: 'discover' }
}

export async function performLogout() {
  await logoutApi()
  const auth = useAuthStore()
  const profile = useProfileStore()
  auth.logout()
  profile.clearProfile()
  localStorage.removeItem('saathi_onboarding_draft')
  sessionStorage.clear()
  return { ok: true }
}
