import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const AUTH_KEY = 'saathi_auth'

function readAuth() {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const stored = readAuth()
  const token = ref(stored?.token ?? null)
  const userId = ref(stored?.userId ?? null)
  const phone = ref(stored?.phone ?? '')
  const email = ref(stored?.email ?? '')
  const pendingAuth = ref(null)

  const isAuthenticated = computed(() => Boolean(token.value && userId.value))

  function persist() {
    if (!token.value) {
      localStorage.removeItem(AUTH_KEY)
      return
    }
    localStorage.setItem(
      AUTH_KEY,
      JSON.stringify({
        token: token.value,
        userId: userId.value,
        phone: phone.value,
        email: email.value,
      }),
    )
  }

  function setPendingAuth(payload) {
    pendingAuth.value = payload
  }

  function clearPendingAuth() {
    pendingAuth.value = null
  }

  function setSession({ token: t, userId: id, phone: p = '', email: e = '' }) {
    token.value = t
    userId.value = id
    phone.value = p
    email.value = e
    pendingAuth.value = null
    persist()
  }

  function logout() {
    token.value = null
    userId.value = null
    phone.value = ''
    email.value = ''
    pendingAuth.value = null
    localStorage.removeItem(AUTH_KEY)
    sessionStorage.clear()
  }

  return {
    token,
    userId,
    phone,
    email,
    pendingAuth,
    isAuthenticated,
    setPendingAuth,
    clearPendingAuth,
    setSession,
    logout,
    persist,
  }
})
