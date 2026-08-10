import { discoverProfiles } from './discoverProfiles'

export const matchCategories = [
  { id: 'new', label: 'New Matches' },
  { id: 'recent', label: 'Recent' },
  { id: 'favorites', label: 'Favorites' },
]

const categories = ['new', 'recent', 'favorites']

export const matches = discoverProfiles.slice(0, 12).map((p, i) => ({
  id: `match-${i + 1}`,
  profileId: p.id,
  category: categories[i % categories.length],
  name: p.name,
  age: p.age,
  photo: p.photos[0],
  compatibility: p.compatibility,
  lastActive: p.online ? 'Online now' : `${1 + (i % 5)}h ago`,
  isFavorite: i % 3 === 0,
  matchedAt: new Date(Date.now() - i * 86400000).toISOString(),
}))
