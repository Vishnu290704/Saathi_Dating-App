<script setup>
import avatar1 from '@/assets/images/avatar-1.jpg'
import avatar2 from '@/assets/images/avatar-2.jpg'
import avatar3 from '@/assets/images/avatar-3.jpg'
import avatar4 from '@/assets/images/avatar-4.jpg'

const avatars = [
  { src: avatar1, orbit: 'a', alt: 'Member profile' },
  { src: avatar2, orbit: 'b', alt: 'Member profile' },
  { src: avatar3, orbit: 'c', alt: 'Member profile' },
  { src: avatar4, orbit: 'd', alt: 'Member profile' },
]
</script>

<template>
  <div class="avatar-orbit">
    <div
      v-for="avatar in avatars"
      :key="avatar.orbit"
      class="avatar-orbit__item"
      :class="`avatar-orbit__item--${avatar.orbit}`"
    >
      <div class="avatar-orbit__slot">
        <div class="avatar-orbit__card">
          <img
            class="avatar-orbit__img"
            :src="avatar.src"
            :alt="avatar.alt"
            width="80"
            height="80"
            loading="lazy"
            decoding="async"
          />
          <span class="avatar-orbit__badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          </span>
        </div>
      </div>
    </div>

    <div class="match-node match-node--1" aria-hidden="true">
      <div class="match-node__slot">
        <span class="match-node__pill">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        </span>
      </div>
    </div>

    <div class="match-node match-node--2" aria-hidden="true">
      <div class="match-node__slot">
        <span class="match-node__pill">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        </span>
      </div>
    </div>
  </div>
</template>
