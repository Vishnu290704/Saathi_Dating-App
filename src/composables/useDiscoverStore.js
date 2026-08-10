import { ref, computed, shallowRef } from 'vue'
import { discoverProfiles } from '@/data/discoverProfiles'
import { defaultFilters } from '@/data/filterDefaults'
import { filterProfiles, getPreviewCount as countPreview } from '@/utils/filterProfiles'

const filters = ref({ ...defaultFilters })
const allProfiles = shallowRef([...discoverProfiles])

const filteredProfiles = computed(() =>
  filterProfiles(allProfiles.value, filters.value),
)

export function useDiscoverStore() {
  const applyFilters = (next) => {
    filters.value = { ...next }
  }

  const resetFilters = () => {
    filters.value = { ...defaultFilters }
  }

  const previewCount = computed(() =>
    countPreview(allProfiles.value, filters.value),
  )

  return {
    filters,
    allProfiles,
    filteredProfiles,
    applyFilters,
    resetFilters,
    previewCount,
  }
}
