import { discoverProfiles } from './discoverProfiles'

export const likes = discoverProfiles.slice(0, 24).map((p, i) => ({
  id: `like-${i + 1}`,
  profileId: p.id,
  name: p.name,
  age: p.age,
  photo: p.photos[0],
  compatibility: p.compatibility,
  distance: p.distance,
  occupation: p.about.profession,
  verified: p.verified,
  premium: p.premium,
  likedAt: p.likedAt ?? `${1 + (i % 12)}h ago`,
}))
