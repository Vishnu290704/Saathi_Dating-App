<script setup>
import GlassCard from './GlassCard.vue'
import ExpandIcon from './ExpandIcon.vue'

defineProps({
  id: {
    type: String,
    required: true,
  },
  question: {
    type: String,
    required: true,
  },
  answer: {
    type: String,
    required: true,
  },
  index: {
    type: Number,
    required: true,
  },
  open: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['toggle'])
</script>

<template>
  <article class="faq-item" :class="[`faq-item--${index}`, { 'is-open': open }]">
    <GlassCard :delay-index="index">
      <h3 class="sr-only">{{ question }}</h3>

      <button
        :id="`${id}-trigger`"
        class="faq-item__trigger"
        type="button"
        :aria-expanded="open"
        :aria-controls="`${id}-panel`"
        @click="emit('toggle')"
      >
        <span class="faq-item__question">{{ question }}</span>
        <ExpandIcon :open="open" />
      </button>

      <div
        :id="`${id}-panel`"
        class="faq-item__panel"
        role="region"
        :aria-labelledby="`${id}-trigger`"
        :aria-hidden="!open"
      >
        <div class="faq-item__panel-inner">
          <Transition name="faq-answer">
            <p v-if="open" class="faq-item__answer">{{ answer }}</p>
          </Transition>
        </div>
      </div>
    </GlassCard>
  </article>
</template>
