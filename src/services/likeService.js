import { likes } from '@/data/likes'

export async function getLikes() {
  return likes
}

export async function removeLike(id) {
  const idx = likes.findIndex((l) => l.id === id)
  if (idx >= 0) likes.splice(idx, 1)
  return likes
}
