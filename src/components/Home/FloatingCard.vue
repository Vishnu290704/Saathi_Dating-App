<script setup>
import avatar1 from '@/assets/images/avatar-1.jpg'
import avatar2 from '@/assets/images/avatar-2.jpg'
import avatar3 from '@/assets/images/avatar-3.jpg'
import avatar4 from '@/assets/images/avatar-4.jpg'

const avatars = [avatar1, avatar2, avatar3, avatar4]
</script>

<template>
  <div class="floating-card" aria-label="25,000 active members nearby">
    <div class="floating-card__avatars">
      <img
        v-for="(src, index) in avatars"
        :key="index"
        class="floating-card__avatar"
        :src="src"
        alt=""
        width="40"
        height="40"
        loading="lazy"
        decoding="async"
      />
    </div>
    <span class="floating-card__count">+25K</span>
  </div>
</template>
