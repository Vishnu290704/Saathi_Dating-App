<script setup>
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { appNavItems, iconPaths } from '@/data/appNav'
import PremiumCard from '@/components/Discover/PremiumCard.vue'
import UserAvatar from '@/components/Profile/UserAvatar.vue'
import { useProfile } from '@/composables/useProfile'
import { performLogout } from '@/services/userService'

const route = useRoute()
const router = useRouter()
const { displayName, profile } = useProfile()

const isActive = (item) => {
  if (item.routeName === 'profile') return route.name === 'profile'
  return route.path === item.to || route.name === item.routeName
}

const onLogout = async () => {
  await performLogout()
  router.push({ name: 'home' })
}
</script>

<template>
  <aside class="discover-sidebar">
    <RouterLink class="discover-sidebar__logo" to="/">
      <span class="discover-sidebar__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
      </span>
      <span class="discover-sidebar__brand">Saathi</span>
    </RouterLink>

    <nav class="discover-sidebar__nav" aria-label="Main">
      <RouterLink
        v-for="item in appNavItems"
        :key="item.label"
        :to="item.to"
        class="discover-sidebar__link"
        :class="{ 'is-active': isActive(item) }"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="iconPaths[item.icon]" fill="currentColor" /></svg>
        {{ item.label }}
        <span v-if="item.badge" class="discover-sidebar__badge">{{ item.badge }}</span>
      </RouterLink>
    </nav>

    <div class="discover-sidebar__footer">
      <PremiumCard />
      <RouterLink to="/profile" class="discover-sidebar__user">
        <UserAvatar :link="false" size="md" />
        <div class="discover-sidebar__user-info">
          <p class="discover-sidebar__user-name">{{ displayName }}</p>
          <p class="discover-sidebar__user-tier">{{ profile?.premium ? 'Premium' : 'Member' }}</p>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="opacity:0.5"><path d="M7 10l5 5 5-5z" /></svg>
      </RouterLink>
      <button type="button" class="discover-sidebar__logout" @click="onLogout">Log out</button>
    </div>
  </aside>

  <nav class="discover-mobile-nav" aria-label="Mobile">
    <RouterLink
      v-for="item in appNavItems.slice(0, 5)"
      :key="item.label"
      :to="item.to"
      class="discover-mobile-nav__link"
      :class="{ 'is-active': isActive(item) }"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="iconPaths[item.icon]" fill="currentColor" /></svg>
      {{ item.label }}
    </RouterLink>
  </nav>
</template>
