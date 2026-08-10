import { defaultFilters, filterOptions } from '@/data/filterDefaults'
import { discoverProfiles } from '@/data/discoverProfiles'
import { filterProfiles, getPreviewCount as countProfiles } from '@/utils/filterProfiles'

let activeFilters = { ...defaultFilters }

export async function getFilters() {
  return { ...activeFilters }
}

export async function getFilterOptions() {
  return filterOptions
}

export async function applyFilters(filters) {
  activeFilters = { ...filters }
  return activeFilters
}

export async function resetFilters() {
  activeFilters = { ...defaultFilters }
  return activeFilters
}

export function getPreviewCount(filters) {
  return countProfiles(discoverProfiles, filters ?? activeFilters)
}

export function getFilteredProfiles(filters) {
  return filterProfiles(discoverProfiles, filters ?? activeFilters)
}

export function getActiveFilters() {
  return { ...activeFilters }
}
