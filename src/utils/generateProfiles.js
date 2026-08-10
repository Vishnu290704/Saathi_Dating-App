const FIRST = ['Priya', 'Ananya', 'Yashika', 'Meera', 'Kavya', 'Divya', 'Sneha', 'Aisha', 'Riya', 'Nisha', 'Pooja', 'Lakshmi', 'Sana', 'Isha', 'Tanvi', 'Aditi', 'Neha', 'Shreya', 'Kriti', 'Avni']
const LAST = ['Sharma', 'Patel', 'Reddy', 'Iyer', 'Nair', 'Gupta', 'Singh', 'Khan', 'Das', 'Menon']
const CITIES = [
  ['Mumbai, Maharashtra', '3 km away'],
  ['Bangalore, Karnataka', '8 km away'],
  ['Hyderabad, Telangana', '5 km away'],
  ['Chennai, Tamil Nadu', '12 km away'],
  ['Pune, Maharashtra', '6 km away'],
  ['Delhi, NCR', '15 km away'],
  ['Kochi, Kerala', '9 km away'],
  ['Jaipur, Rajasthan', '20 km away'],
  ['Ahmedabad, Gujarat', '11 km away'],
  ['Kolkata, West Bengal', '7 km away'],
]
const INTERESTS_POOL = ['Travel', 'Music', 'Photography', 'Movies', 'Reading', 'Badminton', 'Foodie', 'Gym', 'Yoga', 'Cooking', 'Art', 'Dancing', 'Hiking', 'Coffee', 'Fashion']
const EDUCATIONS = ['B.Tech', 'MBA', 'M.Des', 'B.Com', 'MBBS', 'B.Arch', 'PhD', 'BBA']
const PROFESSIONS = ['Software Engineer', 'Product Designer', 'Doctor', 'Founder', 'Architect', 'Marketing Lead', 'Data Analyst', 'Teacher', 'Consultant']
const RELIGIONS = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Jain']
const LANGS = [['English', 'Hindi'], ['Tamil', 'English'], ['Telugu', 'English'], ['Kannada', 'English'], ['Malayalam', 'English'], ['Hindi', 'English', 'Marathi']]
const GOALS = ['Long-term relationship', 'Serious dating', 'Marriage', 'Friendship first']
const BIOS = [
  'Coffee lover ☕ | Travel enthusiast ✈ | Meaningful conversations 💕',
  'Startup soul · Weekend hiker · Filter coffee addict ☕',
  'Bookworm 📚 | Yoga mornings | Looking for genuine connection',
  'Foodie 🍜 | Music festivals | Adventure seeker',
  'Designer by day · Photographer by night 📸',
]

const photoUrl = (seed, w = 900) =>
  `https://images.unsplash.com/photo-${seed}?w=${w}&q=85&auto=format&fit=crop`

const PHOTO_SEEDS = [
  '1524504388940-b1c1722653e1',
  '1534528741775-53994a69daeb',
  '1544005313-94ddf0286df2',
  '1438761681033-6461ffad8d80',
  '1494790108377-be9c29b29330',
  '1517841905240-472988babdf9',
  '1529629855608-ff0d076cb436',
  '1488426862026-3ee93a5b898e',
]

function pick(arr, i) {
  return arr[i % arr.length]
}

export function generateProfiles(count = 50) {
  return Array.from({ length: count }, (_, i) => {
    const name = pick(FIRST, i)
    const age = 21 + (i % 14)
    const [location, distance] = pick(CITIES, i)
    const id = `${name.toLowerCase()}-${age}-${i}`
    const photos = Array.from({ length: 6 }, (_, pi) =>
      photoUrl(PHOTO_SEEDS[(i + pi) % PHOTO_SEEDS.length], 1200),
    )

    return {
      id,
      name,
      age,
      verified: i % 3 !== 0,
      online: i % 4 !== 0,
      premium: i % 5 === 0,
      location,
      distance,
      compatibility: 82 + (i % 17),
      matchLabel: i % 3 === 0 ? 'Great Match' : i % 2 === 0 ? 'Strong Match' : 'Good Match',
      relationshipGoal: pick(GOALS, i),
      bio: pick(BIOS, i),
      aiStarter: `Ask about ${pick(['their recent trip', 'favorite café', 'weekend plans', 'music taste'], i)}.`,
      photos,
      photoCount: 6,
      about: {
        age,
        height: `${5 + (i % 2)}'${4 + (i % 6)}" (${155 + (i % 20)} cm)`,
        profession: pick(PROFESSIONS, i),
        education: pick(EDUCATIONS, i),
        location: location.split(',')[0],
        religion: pick(RELIGIONS, i),
        languages: pick(LANGS, i),
        lifestyle: i % 2 === 0 ? 'Non-smoker · Social drinker' : 'Non-smoker · Rarely drinks',
      },
      interests: INTERESTS_POOL.filter((_, idx) => idx % 3 !== i % 3).slice(0, 5 + (i % 3)),
      voiceDuration: `0:${String(12 + (i % 18)).padStart(2, '0')}`,
      likedAt: `${1 + (i % 12)}h ago`,
      /** Already liked you — mutual like when you swipe right */
      likedYou: i % 4 === 0 || i % 7 === 2,
    }
  })
}
