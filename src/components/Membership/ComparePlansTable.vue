<script setup>
import { comparisonFeatures } from '@/data/membershipPlans'
import CompareRow from './CompareRow.vue'
</script>

<template>
  <section class="membership-section compare-section" aria-labelledby="compare-title">
    <header class="membership-benefits__header">
      <p class="membership-hero__badge compare-section__label">Compare Plans</p>
      <h2 id="compare-title" class="membership-benefits__title">Compare plans at a glance</h2>
      <p class="membership-hero__desc compare-section__desc">
        Every feature, side by side — so you can choose with confidence.
      </p>
    </header>

    <div class="compare-table-wrap">
      <div class="compare-table__shell">
        <div class="compare-table__glow" aria-hidden="true" />
        <div class="compare-table__scroll">
          <table class="compare-table">
            <thead class="compare-table__head">
              <tr>
                <th scope="col" class="compare-table__th compare-table__th--feature">Feature</th>
                <th scope="col" class="compare-table__th">Starter</th>
                <th scope="col" class="compare-table__th compare-table__th--premium">
                  Premium
                  <span class="compare-table__star" aria-hidden="true">★</span>
                </th>
                <th scope="col" class="compare-table__th">Elite</th>
              </tr>
            </thead>
            <tbody>
              <CompareRow
                v-for="(row, index) in comparisonFeatures"
                :key="row.id"
                :label="row.label"
                :starter="row.starter"
                :premium="row.premium"
                :elite="row.elite"
                :index="index"
              />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>
