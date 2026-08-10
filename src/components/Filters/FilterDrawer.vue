<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { defaultFilters, filterOptions } from '@/data/filterDefaults'
import { getFilters, applyFilters, resetFilters } from '@/services/filterService'
import { useDiscoverStore } from '@/composables/useDiscoverStore'
import { discoverProfiles } from '@/data/discoverProfiles'
import { getPreviewCount as countProfiles } from '@/utils/filterProfiles'

const { applyFilters: storeApply } = useDiscoverStore()

const props = defineProps({
  open: { type: Boolean, default: false },
})

const emit = defineEmits(['update:open', 'apply'])

const local = ref({ ...defaultFilters })
const previewCount = computed(() => countProfiles(discoverProfiles, local.value))

onMounted(async () => {
  local.value = await getFilters()
})

watch(() => props.open, async (v) => {
  if (v) local.value = await getFilters()
})

const close = () => emit('update:open', false)

const toggleChip = (key, value) => {
  const arr = [...(local.value[key] || [])]
  const idx = arr.indexOf(value)
  if (idx >= 0) arr.splice(idx, 1)
  else arr.push(value)
  local.value[key] = arr
}

const onApply = async () => {
  await applyFilters(local.value)
  storeApply(local.value)
  emit('apply', local.value)
  close()
}

const onReset = async () => {
  local.value = await resetFilters()
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="open" class="filter-drawer" role="dialog" aria-modal="true" aria-label="Filters">
        <button type="button" class="filter-drawer__backdrop" aria-label="Close filters" @click="close" />
        <aside class="filter-drawer__panel">
          <header class="filter-drawer__header">
            <h2 class="filter-drawer__title">Filters</h2>
            <button type="button" class="filter-drawer__close" aria-label="Close" @click="close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          </header>

          <div class="filter-drawer__body">
            <section class="filter-section">
              <label class="filter-section__label">Distance: {{ local.distance }} km</label>
              <input v-model.number="local.distance" type="range" min="1" max="100" class="filter-range" />
            </section>

            <section class="filter-section">
              <label class="filter-section__label">Age: {{ local.ageMin }} – {{ local.ageMax }}</label>
              <div class="filter-section__dual">
                <input v-model.number="local.ageMin" type="range" min="18" max="60" class="filter-range" />
                <input v-model.number="local.ageMax" type="range" min="18" max="60" class="filter-range" />
              </div>
            </section>

            <section class="filter-section">
              <label class="filter-section__label">Height: {{ local.heightMin }} – {{ local.heightMax }} cm</label>
              <div class="filter-section__dual">
                <input v-model.number="local.heightMin" type="range" min="140" max="210" class="filter-range" />
                <input v-model.number="local.heightMax" type="range" min="140" max="210" class="filter-range" />
              </div>
            </section>

            <section v-for="(opts, key) in { religion: filterOptions.religion, languages: filterOptions.languages, education: filterOptions.education, occupation: filterOptions.occupation, lifestyle: filterOptions.lifestyle, relationshipGoal: filterOptions.relationshipGoal, interests: filterOptions.interests }" :key="key" class="filter-section">
              <h3 class="filter-section__title">{{ key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1') }}</h3>
              <div class="filter-chips">
                <button
                  v-for="opt in opts"
                  :key="opt"
                  type="button"
                  class="filter-chips__item"
                  :class="{ 'is-active': local[key]?.includes(opt) }"
                  @click="toggleChip(key, opt)"
                >{{ opt }}</button>
              </div>
            </section>

            <section class="filter-section filter-section--toggles">
              <label class="filter-toggle">
                <span>Verified Only</span>
                <input v-model="local.verifiedOnly" type="checkbox" class="filter-toggle__input" />
                <span class="filter-toggle__track" />
              </label>
              <label class="filter-toggle">
                <span>Online Only</span>
                <input v-model="local.onlineOnly" type="checkbox" class="filter-toggle__input" />
                <span class="filter-toggle__track" />
              </label>
              <label class="filter-toggle">
                <span>Premium Only</span>
                <input v-model="local.premiumOnly" type="checkbox" class="filter-toggle__input" />
                <span class="filter-toggle__track" />
              </label>
            </section>
          </div>

          <footer class="filter-drawer__footer">
            <p class="filter-drawer__preview">{{ previewCount }} profiles match</p>
            <div class="filter-drawer__actions">
              <button type="button" class="filter-drawer__reset" @click="onReset">Reset</button>
              <button type="button" class="filter-drawer__apply btn-ripple" @click="onApply">Apply Filters</button>
            </div>
          </footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>
