import { defaultFilters } from '@/data/filterDefaults'

export function parseHeightCm(heightStr) {
  if (!heightStr) return 165
  const match = heightStr.match(/(\d+)\s*cm/i)
  if (match) return Number(match[1])
  const ft = heightStr.match(/(\d)'(\d+)/)
  if (ft) return Math.round(Number(ft[1]) * 30.48 + Number(ft[2]) * 2.54)
  return 165
}

export function parseDistanceKm(distanceStr) {
  if (!distanceStr) return 50
  const match = distanceStr.match(/(\d+)/)
  return match ? Number(match[1]) : 50
}

export function filterProfiles(profiles, filters) {
  return profiles.filter((p) => {
    if (p.age < filters.ageMin || p.age > filters.ageMax) return false

    const height = parseHeightCm(p.about?.height)
    if (height < filters.heightMin || height > filters.heightMax) return false

    const dist = parseDistanceKm(p.distance)
    if (dist > filters.distance) return false

    if (filters.verifiedOnly && !p.verified) return false
    if (filters.onlineOnly && !p.online) return false
    if (filters.premiumOnly && !p.premium) return false

    if (filters.religion?.length && !filters.religion.includes(p.about?.religion)) return false
    if (filters.languages?.length && !filters.languages.some((l) => p.about?.languages?.includes(l))) return false
    if (filters.education?.length && !filters.education.some((e) => p.about?.education?.includes(e))) return false
    if (filters.occupation?.length && !filters.occupation.some((o) => p.about?.profession?.includes(o))) return false
    if (filters.lifestyle?.length && !filters.lifestyle.some((l) => p.about?.lifestyle?.includes(l))) return false
    if (filters.relationshipGoal?.length && !filters.relationshipGoal.some((g) => p.relationshipGoal?.toLowerCase().includes(g.toLowerCase()))) return false
    if (filters.interests?.length && !filters.interests.some((i) => p.interests?.includes(i))) return false

    return true
  })
}

export function getPreviewCount(profiles, filters) {
  return filterProfiles(profiles, filters).length
}
