<script setup>
import { ref } from 'vue'
import DiscoverLayout from '@/components/Discover/DiscoverLayout.vue'
import AppPageHeader from '@/components/App/AppPageHeader.vue'
import ProfileHero from '@/components/Profile/ProfileHero.vue'
import ProfileStats from '@/components/Profile/ProfileStats.vue'
import ProfileAbout from '@/components/Profile/ProfileAbout.vue'
import ProfileGallery from '@/components/Profile/ProfileGallery.vue'
import ProfileInterests from '@/components/Profile/ProfileInterests.vue'
import ProfileExtras from '@/components/Profile/ProfileExtras.vue'
import ImageViewer from '@/components/Image/ImageViewer.vue'
import { useProfile } from '@/composables/useProfile'

const { profile, galleryPhotos, hasProfile } = useProfile()

const viewerOpen = ref(false)
const viewerIndex = ref(0)

const openGallery = (index) => {
  viewerIndex.value = index
  viewerOpen.value = true
}
</script>

<template>
  <DiscoverLayout>
    <template #header>
      <AppPageHeader title="My Profile" />
    </template>

    <div v-if="hasProfile && profile" class="app-page profile-page">
      <div class="app-page__content profile-page__content">
        <ProfileHero @open-gallery="openGallery" />
        <ProfileStats />

        <div class="profile-page__mid">
          <ProfileAbout />
          <div class="profile-page__mid-right">
            <ProfileGallery @open="openGallery" />
            <ProfileInterests />
          </div>
        </div>

        <ProfileExtras />
      </div>
    </div>

    <ImageViewer
      v-model:open="viewerOpen"
      :photos="galleryPhotos"
      :start-index="viewerIndex"
    />
  </DiscoverLayout>
</template>

<style>
@import '@/styles/AppPages.css';
@import '@/styles/Profile.css';
</style>
