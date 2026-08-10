<script setup>
defineProps({
  lite: { type: Boolean, default: false },
})
</script>

<template>
  <div class="discover-bg" :class="{ 'discover-bg--lite': lite }" aria-hidden="true">
    <div class="discover-bg__radial discover-bg__radial--1" />
    <div class="discover-bg__radial discover-bg__radial--2" />
    <template v-if="!lite">
      <div class="discover-bg__blob discover-bg__blob--1" />
      <div class="discover-bg__blob discover-bg__blob--2" />
    </template>
  </div>
</template>

<style scoped>
.discover-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.discover-bg__radial {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.discover-bg__radial--1 {
  width: 55vw;
  height: 55vw;
  max-width: 700px;
  max-height: 700px;
  top: -15%;
  right: -10%;
  background: radial-gradient(circle, rgba(255, 92, 138, 0.1) 0%, transparent 68%);
}

.discover-bg__radial--2 {
  width: 45vw;
  height: 45vw;
  max-width: 560px;
  max-height: 560px;
  bottom: -12%;
  left: -8%;
  background: radial-gradient(circle, rgba(255, 138, 101, 0.09) 0%, transparent 65%);
}

.discover-bg__blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(48px);
  opacity: 0.38;
  animation: blob-drift 36s var(--ease-soft) infinite;
  will-change: transform;
}

.discover-bg__blob--1 {
  width: 380px;
  height: 380px;
  top: -8%;
  left: 8%;
  background: rgba(255, 92, 138, 0.28);
}

.discover-bg__blob--2 {
  width: 320px;
  height: 320px;
  bottom: 4%;
  right: 6%;
  background: rgba(255, 138, 101, 0.22);
  animation-delay: -12s;
}

.discover-bg--lite .discover-bg__radial--1 {
  opacity: 0.7;
}

@media (max-width: 900px) {
  .discover-bg__blob {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .discover-bg__blob {
    animation: none;
  }
}
</style>
