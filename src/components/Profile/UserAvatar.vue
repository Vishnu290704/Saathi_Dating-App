<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useProfile } from '@/composables/useProfile'

const props = defineProps({
  size: { type: String, default: 'md' },
  to: { type: String, default: '/profile' },
  alt: { type: String, default: '' },
  link: { type: Boolean, default: true },
})

const { primaryPhoto, displayName } = useProfile()

const src = computed(() => primaryPhoto.value)
const label = computed(() => props.alt || displayName.value)
const initial = computed(() => (displayName.value || 'S').slice(0, 1).toUpperCase())
</script>

<template>
  <component
    :is="link ? RouterLink : 'span'"
    :to="link ? to : undefined"
    class="user-avatar"
    :class="`user-avatar--${size}`"
  >
    <img
      v-if="src"
      :src="src"
      :alt="label"
      class="user-avatar__img"
      loading="lazy"
      decoding="async"
    />
    <span v-else class="user-avatar__fallback" aria-hidden="true">{{ initial }}</span>
  </component>
</template>

<style scoped>
.user-avatar {
  display: grid;
  place-items: center;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  background: rgba(255, 214, 229, 0.5);
  border: 2px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 4px 12px rgba(255, 92, 138, 0.15);
  text-decoration: none;
}

.user-avatar--sm { width: 2rem; height: 2rem; }
.user-avatar--md { width: 2.35rem; height: 2.35rem; }
.user-avatar--lg { width: 3rem; height: 3rem; }

.user-avatar__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-avatar__fallback {
  font-weight: 700;
  font-size: 0.85rem;
  color: var(--color-rose-hot);
}
</style>
