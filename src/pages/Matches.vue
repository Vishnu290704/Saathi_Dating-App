<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import DiscoverLayout from '@/components/Discover/DiscoverLayout.vue'
import AppPageHeader from '@/components/App/AppPageHeader.vue'
import { getMatches, getMatchCategories, searchMatches } from '@/services/matchService'

const matches = ref([])
const categories = ref([])
const activeCategory = ref('all')
const loading = ref(true)
const searchQuery = ref('')
const isPaused = ref(false)

const filtered = computed(() => {
  let list = activeCategory.value === 'all'
    ? matches.value
    : matches.value.filter((m) => m.category === activeCategory.value)
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter((m) => m.name.toLowerCase().includes(q))
  }
  return list
})

onMounted(async () => {
  loading.value = true
  const [m, c] = await Promise.all([getMatches(), getMatchCategories()])
  matches.value = m
  categories.value = c
  loading.value = false
})

const onSearch = (q) => { searchQuery.value = q }
</script>

<template>
  <DiscoverLayout :is-paused="isPaused">
    <template #header>
      <AppPageHeader title="Matches" show-search @search="onSearch" />
    </template>

    <div class="app-page matches-page">
      <div class="matches-page__tabs">
        <button
          type="button"
          class="matches-page__tab"
          :class="{ 'is-active': activeCategory === 'all' }"
          @click="activeCategory = 'all'"
        >All</button>
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          class="matches-page__tab"
          :class="{ 'is-active': activeCategory === cat.id }"
          @click="activeCategory = cat.id"
        >{{ cat.label }}</button>
      </div>

      <div class="app-page__content">
        <div v-if="loading" class="matches-page__grid">
          <div v-for="i in 6" :key="i" class="match-card-item skeleton" style="height: 200px" />
        </div>

        <div v-else-if="filtered.length" class="matches-page__grid">
          <RouterLink
            v-for="match in filtered"
            :key="match.id"
            :to="`/profile/${match.profileId}`"
            class="match-card-item glass-card"
          >
            <div class="match-card-item__photo">
              <img :src="match.photo" :alt="match.name" loading="lazy" decoding="async" />
              <span class="match-card-item__compat">{{ match.compatibility }}%</span>
            </div>
            <div class="match-card-item__info">
              <h3>{{ match.name }}, {{ match.age }}</h3>
              <p>{{ match.lastActive }}</p>
            </div>
            <span v-if="match.isFavorite" class="match-card-item__fav" aria-label="Favorite">★</span>
          </RouterLink>
        </div>

        <div v-else class="empty-state">
          <div class="empty-state__icon">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
          </div>
          <h3 class="empty-state__title">No matches yet</h3>
          <p class="empty-state__text">Keep swiping on Discover to find your perfect match.</p>
        </div>
      </div>
    </div>
  </DiscoverLayout>
</template>

<style>
@import '@/styles/AppPages.css';
@import '@/styles/Matches.css';
</style>
