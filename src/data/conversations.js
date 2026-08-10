import { discoverProfiles } from './discoverProfiles'

export const conversations = [
  {
    id: 'conv-1',
    profileId: 'yashika-21',
    name: 'Yashika',
    photo: discoverProfiles[0].photos[0],
    online: true,
    unread: 2,
    lastMessage: 'That sounds amazing! When are you free? ✨',
    lastTime: '2m ago',
    messages: [
      { id: 'm1', sender: 'them', text: 'Hey! Loved your profile 😊', time: '10:30 AM', read: true },
      { id: 'm2', sender: 'me', text: 'Thank you! Your travel photos are incredible.', time: '10:32 AM', read: true },
      { id: 'm3', sender: 'them', text: 'That sounds amazing! When are you free? ✨', time: '10:35 AM', read: false },
    ],
  },
  {
    id: 'conv-2',
    profileId: 'priya-24',
    name: 'Priya',
    photo: discoverProfiles[1].photos[0],
    online: false,
    unread: 0,
    lastMessage: 'Coffee this weekend?',
    lastTime: '1h ago',
    messages: [
      { id: 'm1', sender: 'them', text: 'Hi Vishnu! 👋', time: 'Yesterday', read: true },
      { id: 'm2', sender: 'me', text: 'Hey Priya! How\'s your week going?', time: 'Yesterday', read: true },
      { id: 'm3', sender: 'them', text: 'Coffee this weekend?', time: '9:15 AM', read: true },
    ],
  },
  {
    id: 'conv-3',
    profileId: 'ananya-26',
    name: 'Ananya',
    photo: discoverProfiles[2].photos[0],
    online: true,
    unread: 0,
    lastMessage: 'You: Sounds like a plan!',
    lastTime: 'Yesterday',
    messages: [
      { id: 'm1', sender: 'them', text: 'Want to try that new café in Indiranagar?', time: 'Yesterday', read: true },
      { id: 'm2', sender: 'me', text: 'Sounds like a plan!', time: 'Yesterday', read: true },
    ],
  },
]
