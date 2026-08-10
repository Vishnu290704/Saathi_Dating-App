import { notifications, notificationCategories } from '@/data/notifications'

export async function getNotifications(category = 'all') {
  if (category === 'all') return notifications
  return notifications.filter((n) => n.category === category)
}

export async function getNotificationCategories() {
  return notificationCategories
}

export async function markAsRead(id) {
  const n = notifications.find((item) => item.id === id)
  if (n) n.read = true
  return n
}

export async function markAllRead() {
  notifications.forEach((n) => { n.read = true })
}
