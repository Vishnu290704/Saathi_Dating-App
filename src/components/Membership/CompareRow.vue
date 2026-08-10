<script setup>
import { comparisonFeatures } from '@/data/membershipPlans'
import CompareCell from './CompareCell.vue'

defineProps({
  label: { type: String, required: true },
  starter: { type: [Boolean, String], default: false },
  premium: { type: [Boolean, String], default: false },
  elite: { type: [Boolean, String], default: false },
  index: { type: Number, default: 0 },
})
</script>

<template>
  <tr class="compare-row" :class="`compare-row--${index}`">
    <th scope="row" class="compare-row__feature">{{ label }}</th>
    <td class="compare-row__cell">
      <CompareCell :value="starter" />
    </td>
    <td class="compare-row__cell compare-row__cell--premium">
      <CompareCell :value="premium" />
    </td>
    <td class="compare-row__cell">
      <CompareCell :value="elite" />
    </td>
  </tr>
</template>
