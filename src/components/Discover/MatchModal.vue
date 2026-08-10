<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  open: { type: Boolean, default: false },
  profile: { type: Object, default: null },
  userPhoto: { type: String, default: '' },
})

defineEmits(['close', 'keep-swiping'])
</script>

<template>
  <Teleport to="body">
    <Transition name="match-modal">
      <div v-if="open && profile" class="match-modal" role="dialog" aria-modal="true" aria-labelledby="match-title">
        <div class="match-modal__backdrop" @click="$emit('close')" />

        <div class="match-modal__panel">
          <div class="match-modal__confetti" aria-hidden="true">
            <span v-for="i in 12" :key="i" class="match-modal__spark" :style="{ '--i': i }" />
          </div>

          <p class="match-modal__eyebrow">It's a Match!</p>
          <h2 id="match-title" class="match-modal__title">
            You and {{ profile.name }} liked each other
          </h2>

          <div class="match-modal__avatars">
            <div class="match-modal__avatar match-modal__avatar--you">
              <img v-if="userPhoto" :src="userPhoto" alt="You" />
              <span v-else class="match-modal__avatar-fallback">You</span>
            </div>
            <span class="match-modal__heart" aria-hidden="true">💕</span>
            <div class="match-modal__avatar match-modal__avatar--them">
              <img :src="profile.photos?.[0]" :alt="profile.name" />
            </div>
          </div>

          <p class="match-modal__hint">
            Start a conversation and plan your first date.
          </p>

          <div class="match-modal__actions">
            <RouterLink
              :to="{ name: 'messages', query: { match: profile.id } }"
              class="match-modal__btn match-modal__btn--primary"
              @click="$emit('close')"
            >
              Send a message
            </RouterLink>
            <button type="button" class="match-modal__btn match-modal__btn--ghost" @click="$emit('keep-swiping')">
              Keep swiping
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.match-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 1.25rem;
}

.match-modal__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(26, 18, 24, 0.55);
  backdrop-filter: blur(8px);
}

.match-modal__panel {
  position: relative;
  width: min(420px, 100%);
  padding: 2rem 1.75rem 1.75rem;
  border-radius: var(--radius-xl);
  background: linear-gradient(165deg, rgba(255, 255, 255, 0.97), rgba(255, 247, 249, 0.98));
  border: 1px solid var(--color-glass-border);
  box-shadow: var(--shadow-card);
  text-align: center;
  overflow: hidden;
}

.match-modal__confetti {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.match-modal__spark {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-rose-hot);
  top: 20%;
  left: calc(8% + var(--i) * 7%);
  animation: match-spark 1.2s ease-out calc(var(--i) * 0.06s) infinite alternate;
}

.match-modal__eyebrow {
  margin: 0 0 0.35rem;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-rose-hot);
}

.match-modal__title {
  margin: 0 0 1.25rem;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.2rem + 1vw, 1.85rem);
  font-weight: 600;
  color: var(--color-ink);
  line-height: 1.2;
}

.match-modal__avatars {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.match-modal__avatar {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid white;
  box-shadow: var(--shadow-float);
  background: var(--color-blush);
}

.match-modal__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.match-modal__avatar-fallback {
  display: grid;
  place-items: center;
  height: 100%;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-gray);
}

.match-modal__heart {
  font-size: 1.75rem;
  animation: match-heart-pop 0.8s ease-out;
}

.match-modal__hint {
  margin: 0 0 1.35rem;
  color: var(--color-gray);
  font-size: 0.92rem;
}

.match-modal__actions {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.match-modal__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 1.25rem;
  border-radius: var(--radius-pill);
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.15s ease;
}

.match-modal__btn--primary {
  background: var(--gradient-brand);
  color: white;
  box-shadow: var(--shadow-btn);
}

.match-modal__btn--ghost {
  background: transparent;
  color: var(--color-gray);
  border: 1px solid var(--color-glass-border-soft);
}

.match-modal__btn:hover {
  transform: translateY(-1px);
}

.match-modal-enter-active,
.match-modal-leave-active {
  transition: opacity 0.35s ease;
}

.match-modal-enter-active .match-modal__panel,
.match-modal-leave-active .match-modal__panel {
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease;
}

.match-modal-enter-from,
.match-modal-leave-to {
  opacity: 0;
}

.match-modal-enter-from .match-modal__panel,
.match-modal-leave-to .match-modal__panel {
  opacity: 0;
  transform: scale(0.92) translateY(20px);
}

@keyframes match-spark {
  from { transform: translateY(0) scale(1); opacity: 0.8; }
  to { transform: translateY(-24px) scale(0.4); opacity: 0; }
}

@keyframes match-heart-pop {
  0% { transform: scale(0.5); opacity: 0; }
  70% { transform: scale(1.15); }
  100% { transform: scale(1); opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .match-modal__spark,
  .match-modal__heart {
    animation: none;
  }
}
</style>
