<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import AuthShell from '@/components/Auth/AuthShell.vue'
import { forgotPassword } from '@/services/authService'

const email = ref('')
const loading = ref(false)
const message = ref('')

const onSubmit = async () => {
  loading.value = true
  const res = await forgotPassword({ email: email.value })
  loading.value = false
  message.value = res.message
}
</script>

<template>
  <AuthShell title="Reset password" subtitle="We'll send a reset link to your email.">
    <form @submit.prevent="onSubmit">
      <div class="auth-field">
        <label for="fp-email">Email</label>
        <input id="fp-email" v-model="email" type="email" required autocomplete="email" />
      </div>
      <p v-if="message" class="auth-error" style="color: var(--color-rose-hot)">{{ message }}</p>
      <button type="submit" class="auth-submit btn-ripple" :disabled="loading">
        {{ loading ? 'Sending…' : 'Send reset link' }}
      </button>
    </form>
    <div class="auth-links">
      <RouterLink to="/login">Back to login</RouterLink>
    </div>
  </AuthShell>
</template>
