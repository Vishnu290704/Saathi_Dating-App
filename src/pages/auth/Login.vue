<script setup>
import { ref } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import AuthShell from '@/components/Auth/AuthShell.vue'
import { login, sendOtp } from '@/services/authService'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const phone = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const onSubmit = async () => {
  error.value = ''
  loading.value = true
  const res = await login({ phone: phone.value, password: password.value })
  loading.value = false
  if (!res.ok) {
    error.value = res.message
    return
  }

  auth.setPendingAuth({
    user: res.user,
    mode: 'login',
    redirect: route.query.redirect || null,
  })
  await sendOtp({ phone: phone.value })
  router.push({ name: 'otp', query: { phone: phone.value } })
}
</script>

<template>
  <AuthShell title="Welcome back" subtitle="Log in to continue your Saathi journey.">
    <form @submit.prevent="onSubmit">
      <div class="auth-field">
        <label for="login-phone">Phone or email</label>
        <input id="login-phone" v-model="phone" type="text" required autocomplete="username" />
      </div>
      <div class="auth-field">
        <label for="login-pass">Password</label>
        <input id="login-pass" v-model="password" type="password" required autocomplete="current-password" />
      </div>
      <p v-if="error" class="auth-error">{{ error }}</p>
      <button type="submit" class="auth-submit btn-ripple" :disabled="loading">
        {{ loading ? 'Signing in…' : 'Continue' }}
      </button>
    </form>
    <div class="auth-links">
      <RouterLink to="/forgot-password">Forgot password?</RouterLink>
      <div class="auth-divider">or</div>
      New here? <RouterLink to="/signup">Create account</RouterLink>
    </div>
  </AuthShell>
</template>
