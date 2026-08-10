<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'

const Sidebar = defineAsyncComponent(() => import('./Sidebar.vue'))
const GlassBackground = defineAsyncComponent(() => import('./GlassBackground.vue'))
const FloatingHearts = defineAsyncComponent(() => import('./FloatingHearts.vue'))
const DiscoverParticles = defineAsyncComponent(() => import('./DiscoverParticles.vue'))
const DiscoverSparkles = defineAsyncComponent(() => import('./DiscoverSparkles.vue'))

defineProps({
  isPaused: { type: Boolean, default: false },
})

const route = useRoute()
const isDiscover = computed(() => route.name === 'discover')
</script>

<template>
  <div
    class="discover-app"
    :class="{
      'is-paused': isPaused,
      'is-stay-discover': isDiscover,
      'discover-app--lite': !isDiscover,
    }"
  >
    <GlassBackground :lite="!isDiscover" />
    <template v-if="isDiscover">
      <DiscoverParticles />
      <DiscoverSparkles />
      <FloatingHearts />
    </template>

    <Sidebar />

    <div class="discover-main" :class="{ 'discover-main--stay': isDiscover }">
      <slot v-if="!isDiscover" name="header" />
      <slot />
    </div>
  </div>
</template>

<style>
@import '@/styles/Discover.css';
@import '@/styles/Sidebar.css';
@import '@/styles/animations.css';

.discover-app.is-stay-discover {
  background: var(--gradient-page);
}

.discover-app--lite {
  background: var(--gradient-page);
}

.discover-main--stay {
  background: transparent;
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
</style>
