<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DiscoverLayout from '@/components/Discover/DiscoverLayout.vue'
import AppPageHeader from '@/components/App/AppPageHeader.vue'
import { membershipPlans } from '@/data/membershipPlans'

const route = useRoute()
const router = useRouter()
const planId = computed(() => route.query.plan || 'gold')
const plan = computed(() => membershipPlans.find((p) => p.id === planId.value) || membershipPlans[1])
const priceLabel = computed(() => `₹${plan.value.monthlyPrice ?? 999}`)

const form = ref({ name: '', number: '', expiry: '', cvc: '' })
const loading = ref(false)
const success = ref(false)

const pay = async () => {
  loading.value = true
  await new Promise((r) => setTimeout(r, 900))
  loading.value = false
  success.value = true
  setTimeout(() => router.push('/membership'), 1500)
}
</script>

<template>
  <DiscoverLayout>
    <template #header>
      <AppPageHeader title="Payment" />
    </template>

    <div class="app-page">
      <div class="app-page__content payment-page">
        <section class="payment-summary glass-card">
          <h2>{{ plan.name }} Membership</h2>
          <p class="payment-summary__price">{{ priceLabel }}/mo</p>
          <p style="font-size: 0.85rem; color: var(--color-gray); margin-top: 0.35rem">
            Cancel anytime. Secure checkout (demo).
          </p>
        </section>

        <form class="payment-form glass-card" @submit.prevent="pay">
          <h3>Card details</h3>
          <div class="payment-field">
            <label>Name on card</label>
            <input v-model="form.name" required autocomplete="cc-name" />
          </div>
          <div class="payment-field">
            <label>Card number</label>
            <input v-model="form.number" required inputmode="numeric" placeholder="4242 4242 4242 4242" autocomplete="cc-number" />
          </div>
          <div class="payment-row">
            <div class="payment-field">
              <label>Expiry</label>
              <input v-model="form.expiry" required placeholder="MM/YY" autocomplete="cc-exp" />
            </div>
            <div class="payment-field">
              <label>CVC</label>
              <input v-model="form.cvc" required inputmode="numeric" placeholder="123" autocomplete="cc-csc" />
            </div>
          </div>
          <button type="submit" class="payment-submit btn-ripple" :disabled="loading || success">
            {{ success ? 'Payment successful ✓' : loading ? 'Processing…' : 'Pay securely' }}
          </button>
          <p class="payment-note">Demo mode — no real charge. Laravel payment gateway later.</p>
        </form>
      </div>
    </div>
  </DiscoverLayout>
</template>

<style>
@import '@/styles/AppPages.css';
@import '@/styles/Payment.css';
</style>
