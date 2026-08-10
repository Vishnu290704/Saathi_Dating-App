<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import DiscoverLayout from '@/components/Discover/DiscoverLayout.vue'
import AppPageHeader from '@/components/App/AppPageHeader.vue'
import { getNotifications, getNotificationCategories, markAsRead, markAllRead } from '@/services/notificationService'

const items = ref([])
const categories = ref([])
const activeTab = ref('all')
const loading = ref(true)

const filtered = computed(() => {
  if (activeTab.value === 'all') return items.value
  return items.value.filter((n) => n.category === activeTab.value)
})

const unreadCount = computed(() => items.value.filter((n) => !n.read).length)

onMounted(async () => {
  loading.value = true
  const [n, c] = await Promise.all([getNotifications(), getNotificationCategories()])
  items.value = n
  categories.value = c
  loading.value = false
})

const onRead = async (id) => {
  await markAsRead(id)
  const item = items.value.find((n) => n.id === id)
  if (item) item.read = true
}

const onReadAll = async () => {
  await markAllRead()
  items.value.forEach((n) => { n.read = true })
}
</script>

<template>
  <DiscoverLayout>
    <template #header>
      <AppPageHeader title="Notifications" />
    </template>

    <div class="app-page notifications-page">
      <div class="notifications-page__toolbar">
        <div class="notifications-page__tabs">
          <button
            v-for="tab in categories"
            :key="tab.id"
            type="button"
            class="notifications-page__tab"
            :class="{ 'is-active': activeTab === tab.id }"
            @click="activeTab = tab.id"
          >{{ tab.label }}</button>
        </div>
        <button v-if="unreadCount" type="button" class="notifications-page__read-all" @click="onReadAll">
          Mark all read
        </button>
      </div>

      <div class="app-page__content">
        <div v-if="loading" class="notifications-page__list">
          <div v-for="i in 5" :key="i" class="skeleton" style="height: 72px; margin-bottom: 0.5rem" />
        </div>

        <div v-else-if="filtered.length" class="notifications-page__list">
          <article
            v-for="item in filtered"
            :key="item.id"
            class="notification-item glass-card"
            :class="{ 'is-unread': !item.read }"
            @click="onRead(item.id)"
          >
            <div class="notification-item__avatar">
              <img v-if="item.avatar" :src="item.avatar" alt="" loading="lazy" decoding="async" />
              <span v-else class="notification-item__icon">{{ item.type[0].toUpperCase() }}</span>
            </div>
            <div class="notification-item__body">
              <h3>{{ item.title }}</h3>
              <p>{{ item.body }}</p>
              <span class="notification-item__time">{{ item.time }}</span>
            </div>
            <RouterLink
              v-if="item.action"
              :to="item.action.to"
              class="notification-item__action"
              @click.stop
            >{{ item.action.label }}</RouterLink>
          </article>
        </div>

        <div v-else class="empty-state">
          <div class="empty-state__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" /></svg>
          </div>
          <h3 class="empty-state__title">All caught up</h3>
          <p class="empty-state__text">No notifications in this category.</p>
        </div>
      </div>
    </div>
  </DiscoverLayout>
</template>

<style>
@import '@/styles/AppPages.css';
@import '@/styles/Notifications.css';
</style>
