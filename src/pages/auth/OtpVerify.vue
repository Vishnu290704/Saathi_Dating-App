<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import AuthShell from '@/components/Auth/AuthShell.vue'
import OtpInput from '@/components/Onboarding/OtpInput.vue'
import { verifyOtp, sendOtp, requestVoiceOtp, completeAuthSession } from '@/services/authService'
import { useAuthStore } from '@/stores/auth'
import { useProfileStore } from '@/stores/profile'
import { resolvePostAuthDestination } from '@/services/userService'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const profile = useProfileStore()

const code = ref('')
const loading = ref(false)
const error = ref('')
const phone = computed(() => route.query.phone || auth.pendingAuth?.user?.phone || '')

const onVerify = async () => {
  loading.value = true
  error.value = ''
  const res = await verifyOtp({ code: code.value })
  if (!res.ok) {
    loading.value = false
    error.value = res.message
    return
  }

  const pending = auth.pendingAuth
  if (!pending?.user) {
    loading.value = false
    error.value = 'Session expired. Please log in again.'
    router.push('/login')
    return
  }

  const session = await completeAuthSession(pending.user)
  auth.setSession({
    token: session.token,
    userId: pending.user.id,
    phone: pending.user.phone || '',
    email: pending.user.email || '',
  })

  if (pending.mode === 'signup') {
    profile.clearProfile()
    localStorage.removeItem('saathi_onboarding_draft')
  }

  loading.value = false
  const dest = await resolvePostAuthDestination()
  if (pending.redirect && profile.isComplete && !String(pending.redirect).includes('onboarding')) {
    router.push(String(pending.redirect))
    return
  }
  router.push(dest)
}

const resend = async (channel = 'sms') => {
  if (channel === 'voice') await requestVoiceOtp({ phone: phone.value })
  else await sendOtp({ phone: phone.value })
}
</script>

<template>
  <AuthShell
    title="Enter your code"
    :subtitle="phone ? `Sent to ${phone}. Demo OTP: 123456` : 'Demo OTP: 123456'"
  >
    <OtpInput v-model="code" @complete="onVerify" />
    <p v-if="error" class="auth-error" style="margin-top: 1rem">{{ error }}</p>
    <button
      type="button"
      class="auth-submit btn-ripple"
      style="margin-top: 1.25rem"
      :disabled="code.length < 6 || loading"
      @click="onVerify"
    >
      {{ loading ? 'Verifying…' : 'Verify' }}
    </button>
    <div class="auth-links">
      <button type="button" class="auth-text-btn" @click="resend('sms')">Resend OTP</button>
      ·
      <button type="button" class="auth-text-btn" @click="resend('voice')">Voice OTP</button>
      <div style="margin-top: 0.75rem">
        <RouterLink to="/login">Back to login</RouterLink>
      </div>
    </div>
  </AuthShell>
</template>

<style>
@import '@/styles/Auth.css';

.auth-text-btn {
  background: none;
  border: none;
  color: var(--color-rose-hot);
  font-weight: 600;
  cursor: pointer;
  font-size: inherit;
}
</style>
