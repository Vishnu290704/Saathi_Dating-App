<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import { useAuthStore } from '@/stores/auth'
import { useProfileStore } from '@/stores/profile'
import { performLogout } from '@/services/userService'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const profile = useProfileStore()
const { isScrolled } = useScrollAnimation(20)
const menuOpen = ref(false)

const guestLinks = [
  { name: 'Home', to: '/' },
  { name: 'About', to: { path: '/', hash: '#about' } },
  { name: 'Membership', to: '/membership' },
]

const memberLinks = [
  { name: 'Discover', to: '/discover' },
  { name: 'Matches', to: '/matches' },
  { name: 'Messages', to: '/messages' },
  { name: 'Likes', to: '/likes' },
  { name: 'Profile', to: '/profile' },
  { name: 'Settings', to: '/settings' },
]

const links = computed(() => {
  if (auth.isAuthenticated && profile.isComplete) return memberLinks
  if (auth.isAuthenticated) return [{ name: 'Complete Profile', to: '/onboarding/1' }, { name: 'Membership', to: '/membership' }]
  return guestLinks
})

const isActive = (link) => {
  if (typeof link.to === 'object' && link.to.hash) {
    return route.path === '/' && route.hash === link.to.hash
  }
  return route.path === link.to
}

const closeMenu = () => { menuOpen.value = false }
const toggleMenu = () => { menuOpen.value = !menuOpen.value }

const onLogout = async () => {
  closeMenu()
  await performLogout()
  router.push({ name: 'home' })
}
</script>

<template>
  <header
    class="navbar"
    :class="{ 'is-scrolled': isScrolled, 'is-open': menuOpen }"
  >
    <div class="navbar__inner">
      <RouterLink class="navbar__logo" to="/" @click="closeMenu" aria-label="Saathi home">
        <span class="navbar__logo-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        </span>
        <span class="navbar__brand">Saathi</span>
      </RouterLink>

      <div class="navbar__menu">
        <nav class="navbar__links" aria-label="Primary">
          <RouterLink
            v-for="link in links"
            :key="link.name"
            :to="link.to"
            class="navbar__link"
            :class="{ 'is-active': isActive(link) }"
            @click="closeMenu"
          >
            {{ link.name }}
          </RouterLink>
        </nav>

        <div class="navbar__actions">
          <template v-if="!auth.isAuthenticated">
            <RouterLink class="navbar__login" to="/login" @click="closeMenu">Login</RouterLink>
            <RouterLink class="navbar__cta btn-ripple magnetic" to="/signup" @click="closeMenu">
              Sign Up
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 2l1.2 3.6L17 7l-3.8 1.4L12 12l-1.2-3.6L7 7l3.8-1.4L12 2zm7 9l.7 2.1L22 14l-2.3.8L19 17l-.7-2.2L16 14l2.3-.9L19 11zM5 14l.8 2.4L8 17.5l-2.2.8L5 21l-.8-2.7L2 17.5l2.2-.9L5 14z"
                  fill="currentColor"
                />
              </svg>
            </RouterLink>
          </template>
          <template v-else>
            <RouterLink
              v-if="profile.isComplete"
              class="navbar__login"
              to="/notifications"
              @click="closeMenu"
            >
              Notifications
            </RouterLink>
            <button type="button" class="navbar__login" @click="onLogout">Log out</button>
            <RouterLink
              class="navbar__cta btn-ripple magnetic"
              :to="profile.isComplete ? '/discover' : '/onboarding/1'"
              @click="closeMenu"
            >
              {{ profile.isComplete ? 'Discover' : 'Finish Profile' }}
            </RouterLink>
          </template>
        </div>
      </div>

      <button
        class="navbar__toggle"
        :class="{ 'is-open': menuOpen }"
        type="button"
        :aria-expanded="menuOpen"
        aria-label="Toggle navigation"
        @click="toggleMenu"
      >
        <span />
      </button>
    </div>
  </header>
</template>
