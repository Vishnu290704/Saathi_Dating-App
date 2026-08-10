import { discoverProfiles } from './discoverProfiles'

export const notificationCategories = [
  { id: 'all', label: 'All' },
  { id: 'likes', label: 'Likes' },
  { id: 'matches', label: 'Matches' },
  { id: 'messages', label: 'Messages' },
  { id: 'visits', label: 'Visits' },
  { id: 'premium', label: 'Premium' },
  { id: 'system', label: 'System' },
]

export const notifications = [
  {
    id: 'n1', category: 'likes', type: 'like',
    title: 'Yashika liked you',
    body: 'She liked your profile. Like back to match!',
    avatar: discoverProfiles[0].photos[0],
    time: '2m ago', read: false,
    action: { label: 'View Profile', to: '/profile/yashika-21' },
  },
  {
    id: 'n2', category: 'matches', type: 'match',
    title: 'New Match with Priya!',
    body: 'You and Priya liked each other. Start chatting!',
    avatar: discoverProfiles[1].photos[0],
    time: '1h ago', read: false,
    action: { label: 'Send Message', to: '/messages' },
  },
  {
    id: 'n3', category: 'messages', type: 'message',
    title: 'Message from Ananya',
    body: 'Want to try that new café in Indiranagar?',
    avatar: discoverProfiles[2].photos[0],
    time: '3h ago', read: true,
    action: { label: 'Reply', to: '/messages' },
  },
  {
    id: 'n4', category: 'visits', type: 'visit',
    title: 'Someone viewed your profile',
    body: '3 people viewed your profile today.',
    avatar: null, time: '5h ago', read: true,
    action: { label: 'See Who', to: '/likes' },
  },
  {
    id: 'n5', category: 'premium', type: 'premium',
    title: 'Premium Feature Unlocked',
    body: 'You can now see who likes you with Premium.',
    avatar: null, time: '1d ago', read: true,
    action: { label: 'Explore', to: '/membership' },
  },
  {
    id: 'n6', category: 'system', type: 'system',
    title: 'Profile verification approved',
    body: 'Your profile is now verified. Enjoy more matches!',
    avatar: null, time: '2d ago', read: true,
    action: null,
  },
]
