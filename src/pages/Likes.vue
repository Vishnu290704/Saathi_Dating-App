<script setup>
import { ref, onMounted } from 'vue'
import DiscoverLayout from '@/components/Discover/DiscoverLayout.vue'
import AppPageHeader from '@/components/App/AppPageHeader.vue'
import LikeCard from '@/components/Likes/LikeCard.vue'
import { getLikes, removeLike } from '@/services/likeService'

const likes = ref([])

onMounted(async () => {
  likes.value = await getLikes()
})

const onReject = async (id) => {
  likes.value = await removeLike(id)
}

const onLike = (id) => {
  likes.value = likes.value.filter((l) => l.id !== id)
}
</script>

<template>
  <DiscoverLayout>
    <template #header>
      <AppPageHeader title="Likes" />
    </template>
    <div class="app-page likes-page">
      <div class="app-page__content">
        <div v-if="likes.length" class="likes-page__grid">
          <LikeCard
            v-for="(like, i) in likes"
            :key="like.id"
            :like="like"
            :style="{ animationDelay: `${Math.min(i * 0.04, 0.4)}s` }"
            @reject="onReject"
            @like="onLike"
          />
        </div>
        <div v-else class="empty-state">
          <h3 class="empty-state__title">No likes yet</h3>
          <p class="empty-state__text">When someone likes you, they'll appear here.</p>
        </div>
      </div>
    </div>
  </DiscoverLayout>
</template>

<style>
@import '@/styles/AppPages.css';
@import '@/styles/Likes.css';
</style>
