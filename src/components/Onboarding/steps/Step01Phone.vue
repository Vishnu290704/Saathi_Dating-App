<script setup>
import { ref } from 'vue'
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { sendOtp, verifyOtp, requestVoiceOtp } from '@/services/authService'
import StepShell from '../StepShell.vue'
import PhoneInput from '../PhoneInput.vue'
import OtpInput from '../OtpInput.vue'

const { draft, canContinue, next } = useOnboardingStore()
const phase = ref('phone')
const otp = ref('')
const loading = ref(false)
const error = ref('')
const resendIn = ref(0)
let timer = null

const startResend = () => {
  resendIn.value = 30
  clearInterval(timer)
  timer = setInterval(() => {
    resendIn.value -= 1
    if (resendIn.value <= 0) clearInterval(timer)
  }, 1000)
}

const send = async (channel = 'sms') => {
  loading.value = true
  error.value = ''
  const phone = `${draft.value.phone.dial}${draft.value.phone.number}`
  if (channel === 'voice') await requestVoiceOtp({ phone })
  else await sendOtp({ phone })
  phase.value = 'otp'
  startResend()
  loading.value = false
}

const onContinue = async () => {
  if (phase.value === 'phone') {
    await send('sms')
    return
  }
  loading.value = true
  const res = await verifyOtp({ code: otp.value })
  loading.value = false
  if (!res.ok) {
    error.value = res.message
    return
  }
  draft.value.phoneVerified = true
  next()
}
</script>

<template>
  <StepShell
    title="What's your number?"
    subtitle="We'll text you a code to confirm it's you. Demo OTP: 123456"
    :can-continue="phase === 'phone' ? canContinue : otp.length === 6"
    :continue-label="phase === 'phone' ? 'Send OTP' : 'Verify & Continue'"
    :loading="loading"
    @continue="onContinue"
  >
    <PhoneInput v-if="phase === 'phone'" v-model="draft.phone" />

    <div v-else class="onboarding-glass">
      <p class="onboarding-field__hint" style="margin-bottom: 1rem; text-align: center">
        Enter the 6-digit code sent to {{ draft.phone.dial }} {{ draft.phone.number }}
      </p>
      <OtpInput v-model="otp" @complete="onContinue" />
      <p v-if="error" class="onboarding-field__warn" style="margin-top: 1rem">{{ error }}</p>
      <div style="display: flex; gap: 0.75rem; justify-content: center; margin-top: 1.25rem; flex-wrap: wrap">
        <button type="button" class="onboarding-btn onboarding-btn--ghost" :disabled="resendIn > 0" @click="send('sms')">
          {{ resendIn > 0 ? `Resend in ${resendIn}s` : 'Resend OTP' }}
        </button>
        <button type="button" class="onboarding-btn onboarding-btn--ghost" @click="send('voice')">Voice OTP</button>
      </div>
    </div>
  </StepShell>
</template>
