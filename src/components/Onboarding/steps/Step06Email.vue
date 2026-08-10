<script setup>
import { ref } from 'vue'
import { useOnboardingStore } from '@/composables/useOnboardingStore'
import { sendOtp, verifyOtp } from '@/services/authService'
import StepShell from '../StepShell.vue'
import OtpInput from '../OtpInput.vue'

const { draft, canContinue, next, skip } = useOnboardingStore()
const verifying = ref(false)
const code = ref('')
const sent = ref(false)
const msg = ref('')

const sendCode = async () => {
  if (!draft.value.email) return
  await sendOtp({ email: draft.value.email, channel: 'email' })
  sent.value = true
  msg.value = 'Demo code: 123456'
}

const verify = async () => {
  verifying.value = true
  const res = await verifyOtp({ code: code.value })
  verifying.value = false
  if (res.ok) {
    draft.value.emailVerified = true
    msg.value = 'Email verified'
  } else {
    msg.value = res.message
  }
}
</script>

<template>
  <StepShell
    title="Add a recovery email"
    subtitle="Optional — helps you recover your account and receive important updates."
    :can-continue="canContinue"
    show-skip
    @continue="next"
    @skip="skip"
  >
    <div class="onboarding-field">
      <label for="email">Email</label>
      <input id="email" v-model="draft.email" type="email" autocomplete="email" placeholder="you@example.com" />
    </div>
    <button
      v-if="draft.email && !draft.emailVerified"
      type="button"
      class="onboarding-btn onboarding-btn--ghost"
      style="margin-bottom: 1rem"
      @click="sent ? verify() : sendCode()"
    >
      {{ sent ? 'Verify email' : 'Send verification' }}
    </button>
    <OtpInput v-if="sent && !draft.emailVerified" v-model="code" />
    <p v-if="msg" class="onboarding-field__hint" style="margin: 0.75rem 0">{{ msg }}</p>
    <label class="onboarding-toggle">
      <span>Send me dating tips &amp; offers</span>
      <input v-model="draft.marketingEmails" type="checkbox" />
    </label>
  </StepShell>
</template>
