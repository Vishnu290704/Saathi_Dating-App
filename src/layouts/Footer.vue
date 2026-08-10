<script setup>
import { RouterLink } from 'vue-router'

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'Discover', to: '/discover' },
      { label: 'How it Works', to: '/how-it-works' },
      { label: 'Success Stories', to: '/success-stories' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Careers', to: '/careers' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', to: '/help' },
      { label: 'Safety', to: '/safety' },
      { label: 'Privacy', to: '/privacy' },
    ],
  },
]
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__brand">
        <RouterLink class="footer__logo" to="/" aria-label="Saathi home">
          <span class="footer__logo-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          </span>
          <span class="footer__brand-name">Saathi</span>
        </RouterLink>
        <p class="footer__tagline">
          Intelligent matching for people who want something real — quiet chemistry,
          shared values, lasting connection.
        </p>
      </div>

      <div v-for="col in columns" :key="col.title">
        <h3 class="footer__col-title">{{ col.title }}</h3>
        <ul class="footer__list">
          <li v-for="link in col.links" :key="link.to">
            <RouterLink :to="link.to">{{ link.label }}</RouterLink>
          </li>
        </ul>
      </div>
    </div>

    <div class="footer__bottom">
      <p class="footer__copy">&copy; {{ new Date().getFullYear() }} Saathi. All rights reserved.</p>
      <div class="footer__legal">
        <RouterLink to="/terms">Terms</RouterLink>
        <RouterLink to="/privacy">Privacy</RouterLink>
        <RouterLink to="/cookies">Cookies</RouterLink>
      </div>
    </div>
  </footer>
</template>
