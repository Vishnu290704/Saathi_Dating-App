<script setup>
import { ref } from 'vue'
import FAQItem from './FAQItem.vue'

const openId = ref('faq-0')

const items = [
  {
    question: 'How does AI matching work?',
    answer:
      'Saathi analyzes compatibility signals — personality traits, values, communication style, and relationship goals — to surface people who align with what matters to you. Recommendations refine over time as you interact, never replacing your judgment, only sharpening it.',
  },
  {
    question: 'Is my personal information secure?',
    answer:
      'Your data is encrypted in transit and at rest. We never sell personal information, and you control what appears on your profile. Privacy settings let you decide who sees your photos, location radius, and online status at any time.',
  },
  {
    question: 'Is Saathi free to use?',
    answer:
      'Saathi offers a generous free tier — create a profile, browse curated matches, and start conversations. Premium plans unlock advanced filters, priority visibility, and deeper compatibility insights for members who want more.',
  },
  {
    question: 'How do I verify my profile?',
    answer:
      'Complete a quick photo verification in-app: take a live selfie that matches your profile photos. Verified members receive a badge that builds trust and increases match quality across the community.',
  },
  {
    question: 'Can I control who sees my profile?',
    answer:
      'Absolutely. Adjust discovery preferences, hide your profile from specific contacts, limit visibility by distance or age, and pause your account whenever you need a break — all from your privacy dashboard.',
  },
  {
    question: 'How can I report suspicious users?',
    answer:
      'Tap the menu on any profile or conversation to report or block. Our safety team reviews reports promptly, and you can attach context to help us act faster. Repeat offenders are removed to keep Saathi respectful and safe.',
  },
]

const toggle = (index) => {
  const id = `faq-${index}`
  openId.value = openId.value === id ? null : id
}

const isOpen = (index) => openId.value === `faq-${index}`
</script>

<template>
  <div class="faq__list" role="list">
    <FAQItem
      v-for="(item, index) in items"
      :key="index"
      :id="`faq-${index}`"
      :index="index"
      :question="item.question"
      :answer="item.answer"
      :open="isOpen(index)"
      role="listitem"
      @toggle="toggle(index)"
    />
  </div>
</template>
