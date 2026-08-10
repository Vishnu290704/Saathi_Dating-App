<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import DiscoverLayout from '@/components/Discover/DiscoverLayout.vue'
import AppPageHeader from '@/components/App/AppPageHeader.vue'
import { performLogout } from '@/services/userService'

const router = useRouter()

const sections = [
  {
    title: 'Account',
    items: [
      { label: 'Edit Profile', to: '/profile/edit', icon: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' },
      { label: 'Subscription', to: '/membership', icon: 'M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z' },
      { label: 'Payments', to: '/payment', icon: 'M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z' },
    ],
  },
  {
    title: 'Privacy & Security',
    items: [
      { label: 'Safety Center', to: '/safety-center', icon: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z' },
      { label: 'Privacy', to: '/privacy', icon: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z' },
      { label: 'Blocked Users', to: '/settings', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM4 12c0-4.42 3.58-8 8-8 1.85 0 3.55.63 4.9 1.69L5.69 16.9C4.63 15.55 4 13.85 4 12zm8 8c-1.85 0-3.55-.63-4.9-1.69L18.31 7.1C19.37 8.45 20 10.15 20 12c0 4.42-3.58 8-8 8z' },
      { label: 'Password', to: '/settings', icon: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z' },
      { label: 'Sessions', to: '/settings', icon: 'M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z' },
    ],
  },
  {
    title: 'Preferences',
    items: [
      { label: 'Notifications', to: '/notifications', icon: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z' },
      { label: 'Language', to: '/settings', icon: 'M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z' },
      { label: 'Location', to: '/settings', icon: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z' },
    ],
  },
  {
    title: 'Support',
    items: [
      { label: 'Help Center', to: '/help', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z' },
      { label: 'About Saathi', to: '/about', icon: 'M11 9h2V7h-2m1 13c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8m0-18A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2z' },
    ],
  },
]

const theme = ref('light')
const saved = ref(false)

const onSave = () => {
  saved.value = true
  setTimeout(() => { saved.value = false }, 2000)
}

const onLogout = async () => {
  await performLogout()
  router.push({ name: 'home' })
}

const onDelete = async () => {
  if (!confirm('Delete your account and profile data on this device?')) return
  await performLogout()
  router.push({ name: 'home' })
}
</script>

<template>
  <DiscoverLayout>
    <template #header>
      <AppPageHeader title="Settings" />
    </template>

    <div class="app-page settings-page">
      <div class="app-page__content">
        <div class="settings-page__layout">
          <div class="settings-page__main">
            <section v-for="section in sections" :key="section.title" class="settings-section glass-card">
              <h2 class="settings-section__title">{{ section.title }}</h2>
              <RouterLink
                v-for="item in section.items"
                :key="item.label"
                :to="item.to"
                class="settings-row"
              >
                <span class="settings-row__icon">
                  <svg viewBox="0 0 24 24"><path :d="item.icon" fill="currentColor" /></svg>
                </span>
                <span class="settings-row__label">{{ item.label }}</span>
                <svg class="settings-row__chevron" viewBox="0 0 24 24" fill="currentColor"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" /></svg>
              </RouterLink>
            </section>

            <section class="settings-section glass-card">
              <h2 class="settings-section__title">Appearance</h2>
              <label class="settings-toggle">
                <span>Dark Mode</span>
                <input v-model="theme" type="checkbox" true-value="dark" false-value="light" class="filter-toggle__input" />
                <span class="filter-toggle__track" />
              </label>
            </section>

            <section class="settings-section glass-card settings-section--danger">
              <h2 class="settings-section__title">Account Actions</h2>
              <button type="button" class="settings-logout btn-ripple" @click="onLogout">Log Out</button>
              <button type="button" class="settings-delete" @click="onDelete">Delete Account</button>
            </section>
          </div>
        </div>
      </div>

      <footer class="settings-page__footer">
        <button type="button" class="settings-save btn-ripple" @click="onSave">
          {{ saved ? 'Saved ✓' : 'Save Changes' }}
        </button>
      </footer>
    </div>
  </DiscoverLayout>
</template>

<style>
@import '@/styles/AppPages.css';
@import '@/styles/FilterDrawer.css';
@import '@/styles/Settings.css';
</style>
