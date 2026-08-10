<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import DiscoverLayout from '@/components/Discover/DiscoverLayout.vue'
import AppPageHeader from '@/components/App/AppPageHeader.vue'

const contact = ref({ name: '', phone: '' })
const saved = ref(false)
const checkIn = ref(false)
const panicMsg = ref('')

const saveContact = () => {
  if (!contact.value.name || !contact.value.phone) return
  saved.value = true
}

const panic = () => {
  panicMsg.value = 'Safety alert prepared. In production this notifies your emergency contact and Saathi Safety.'
}

const doCheckIn = () => {
  checkIn.value = true
}
</script>

<template>
  <DiscoverLayout>
    <template #header>
      <AppPageHeader title="Safety Center" />
    </template>

    <div class="app-page">
      <div class="app-page__content safety-page">
        <section class="safety-hero glass-card">
          <h1>Your safety comes first</h1>
          <p>Tools designed to help you date with confidence — privately and on your terms.</p>
        </section>

        <div class="safety-grid">
          <section class="safety-card glass-card">
            <h2>Emergency contact</h2>
            <p>Someone you trust who can be notified if you need help.</p>
            <div class="safety-field">
              <label>Name</label>
              <input v-model="contact.name" type="text" placeholder="Full name" />
            </div>
            <div class="safety-field">
              <label>Phone</label>
              <input v-model="contact.phone" type="tel" placeholder="+91…" />
            </div>
            <button type="button" class="onboarding-btn onboarding-btn--primary" style="width: auto; padding: 0.65rem 1.25rem" @click="saveContact">
              {{ saved ? 'Saved ✓' : 'Save contact' }}
            </button>
          </section>

          <section class="safety-card glass-card">
            <h2>Panic button</h2>
            <p>Instantly prepare a safety alert. Available anytime during chats or meets.</p>
            <button type="button" class="safety-panic" @click="panic">Hold for emergency</button>
            <p v-if="panicMsg" style="margin-top: 0.75rem; font-size: 0.78rem; color: #dc2626">{{ panicMsg }}</p>
          </section>

          <section class="safety-card glass-card">
            <h2>Safety check-in</h2>
            <p>Share that you're safe after a date — or set a reminder to check in.</p>
            <button type="button" class="onboarding-btn onboarding-btn--primary" style="width: auto; padding: 0.65rem 1.25rem" @click="doCheckIn">
              {{ checkIn ? 'Checked in ✓' : 'I\'m safe' }}
            </button>
          </section>

          <section class="safety-card glass-card">
            <h2>Block &amp; report</h2>
            <p>AI moderation reviews reports. You stay in control of who you see.</p>
            <div class="safety-actions">
              <RouterLink to="/settings">Blocked users</RouterLink>
              <RouterLink to="/help">Report a concern</RouterLink>
              <RouterLink to="/privacy">Privacy policy</RouterLink>
            </div>
          </section>

          <section class="safety-card glass-card">
            <h2>AI moderation</h2>
            <p>Photo, message, and scam detection run quietly in the background to keep Saathi trustworthy.</p>
            <div class="safety-actions">
              <span style="padding: 0.55rem 1rem; border-radius: 999px; background: rgba(255,214,229,0.45); font-size: 0.78rem; font-weight: 600">Photo scan</span>
              <span style="padding: 0.55rem 1rem; border-radius: 999px; background: rgba(255,214,229,0.45); font-size: 0.78rem; font-weight: 600">Message filter</span>
              <span style="padding: 0.55rem 1rem; border-radius: 999px; background: rgba(255,214,229,0.45); font-size: 0.78rem; font-weight: 600">Scam detection</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  </DiscoverLayout>
</template>

<style>
@import '@/styles/AppPages.css';
@import '@/styles/Onboarding.css';
@import '@/styles/Safety.css';
</style>
