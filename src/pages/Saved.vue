<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import DiscoverLayout from '@/components/Discover/DiscoverLayout.vue'
import AppPageHeader from '@/components/App/AppPageHeader.vue'
import { getMatches } from '@/services/matchService'

const saved = ref([])

onMounted(async () => {
  const all = await getMatches()
  saved.value = all.filter((m) => m.isFavorite)
})
</script>

<template>
  <DiscoverLayout>
    <template #header>
      <AppPageHeader title="Saved" />
    </template>
    <div class="app-page">
      <div v-if="saved.length" class="app-page__content matches-page__grid">
        <RouterLink
          v-for="item in saved"
          :key="item.id"
          :to="`/profile/${item.profileId}`"
          class="match-card-item glass-card"
        >
          <div class="match-card-item__photo">
            <img :src="item.photo" :alt="item.name" loading="lazy" decoding="async" />
          </div>
          <div class="match-card-item__info">
            <h3>{{ item.name }}, {{ item.age }}</h3>
            <p>Saved</p>
          </div>
        </RouterLink>
      </div>
      <div v-else class="empty-state">
        <h3 class="empty-state__title">No saved profiles</h3>
        <p class="empty-state__text">Save profiles you want to revisit later.</p>
      </div>
    </div>
  </DiscoverLayout>
</template>

<style>
@import '@/styles/AppPages.css';
@import '@/styles/Matches.css';
</style>
