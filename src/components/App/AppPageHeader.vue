<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import NotificationBell from '@/components/Discover/NotificationBell.vue'
import UserAvatar from '@/components/Profile/UserAvatar.vue'

defineProps({
  title: { type: String, required: true },
  showSearch: { type: Boolean, default: false },
})

const emit = defineEmits(['search'])

const route = useRoute()
const isNotifications = computed(() => route.name === 'notifications')
</script>

<template>
  <header class="app-header">
    <h1 class="app-header__title">{{ title }}</h1>

    <div v-if="showSearch" class="app-header__search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
      </svg>
      <input
        type="search"
        class="app-header__search-input"
        placeholder="Search..."
        aria-label="Search"
        @input="emit('search', $event.target.value)"
      />
    </div>

    <div class="app-header__actions">
      <RouterLink
        v-if="!isNotifications"
        to="/notifications"
        class="app-header__notify-link"
      >
        <NotificationBell :count="3" />
      </RouterLink>
      <UserAvatar size="md" />
    </div>
  </header>
</template>
