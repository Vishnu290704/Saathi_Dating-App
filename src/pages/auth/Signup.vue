<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import AuthShell from '@/components/Auth/AuthShell.vue'
import { signup, sendOtp } from '@/services/authService'
import { useAuthStore } from '@/stores/auth'
import { useProfileStore } from '@/stores/profile'

const router = useRouter()
const auth = useAuthStore()
const profile = useProfileStore()

const phone = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const onSubmit = async () => {
  error.value = ''
  if (password.value.length < 6) {
    error.value = 'Password must be at least 6 characters'
    return
  }
  loading.value = true
  const res = await signup({ phone: phone.value, email: email.value, password: password.value })
  loading.value = false
  if (!res.ok) {
    error.value = res.message || 'Could not create account'
    return
  }

  profile.clearProfile()
  localStorage.removeItem('saathi_onboarding_draft')

  auth.setPendingAuth({
    user: res.user,
    mode: 'signup',
    redirect: null,
  })
  await sendOtp({ phone: phone.value })
  router.push({ name: 'otp', query: { phone: phone.value } })
}
</script>

<template>
  <AuthShell title="Join Saathi" subtitle="Create your account and start building real connections.">
    <form @submit.prevent="onSubmit">
      <div class="auth-field">
        <label for="su-phone">Phone</label>
        <input id="su-phone" v-model="phone" type="tel" required autocomplete="tel" placeholder="+91 98765 43210" />
      </div>
      <div class="auth-field">
        <label for="su-email">Email</label>
        <input id="su-email" v-model="email" type="email" required autocomplete="email" />
      </div>
      <div class="auth-field">
        <label for="su-pass">Password</label>
        <input id="su-pass" v-model="password" type="password" required autocomplete="new-password" minlength="6" />
      </div>
      <p v-if="error" class="auth-error">{{ error }}</p>
      <button type="submit" class="auth-submit btn-ripple" :disabled="loading">
        {{ loading ? 'Creating…' : 'Create account' }}
      </button>
    </form>
    <div class="auth-links">
      Already have an account? <RouterLink to="/login">Log in</RouterLink>
    </div>
  </AuthShell>
</template>
