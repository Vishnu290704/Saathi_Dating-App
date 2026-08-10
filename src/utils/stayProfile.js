import { parseHeightCm, parseDistanceKm } from '@/utils/filterProfiles'

export function formatHeight(cm) {
  if (!cm || Number.isNaN(cm)) return '—'
  const feet = Math.floor(cm / 30.48)
  const inches = Math.round((cm / 2.54) % 12)
  return `${cm} cm · ${feet}'${inches}"`
}

/** Map Saathi discover profiles → STAY DiscoverCard shape */
export function mapToStayProfile(p) {
  if (!p) return null
  const heightCm = parseHeightCm(p.about?.height || p.height)
  const distanceKm = parseDistanceKm(p.distance)
  const city = (p.location || p.about?.location || '').split(',')[0] || 'Nearby'
  const lifestyle = String(p.about?.lifestyle || p.lifestyle || '')
  const drinking = /social/i.test(lifestyle) ? 'Socially' : /never|non/i.test(lifestyle) ? 'Never' : 'Socially'
  const smoking = /smoker/i.test(lifestyle) && !/non-smoker/i.test(lifestyle) ? 'Occasionally' : 'Never'
  const interests = p.interests || []

  return {
    id: p.id,
    name: p.name,
    age: p.age,
    photos: (p.photos || []).slice(0, 6),
    profession: p.about?.profession || p.occupation || 'Member',
    heightCm,
    city,
    distanceKm,
    bio: p.bio || '',
    hobbies: interests.slice(0, 3),
    interests: interests.slice(0, 8),
    lookingFor: p.relationshipGoal || 'Dating',
    drinking,
    smoking,
    compatibility: p.compatibility,
    shared: interests.slice(0, 2),
    verified: p.verified,
    online: p.online,
    likedYou: p.likedYou === true,
    _raw: p,
  }
}
