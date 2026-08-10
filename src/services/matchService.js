import { matches as seedMatches, matchCategories } from '@/data/matches'

const STORAGE_KEY = 'saathi_user_matches'

function loadSessionMatches() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function mergeMatches() {
  const session = loadSessionMatches()
  const seedIds = new Set(seedMatches.map((m) => m.profileId))
  const extra = session.filter((m) => !seedIds.has(m.profileId))
  return [...extra, ...seedMatches]
}

export async function getMatches(category = 'all') {
  const all = mergeMatches()
  if (category === 'all') return all
  return all.filter((m) => m.category === category)
}

export async function getMatchCategories() {
  return matchCategories
}

export async function searchMatches(query) {
  const q = query.toLowerCase()
  return mergeMatches().filter((m) => m.name.toLowerCase().includes(q))
}
