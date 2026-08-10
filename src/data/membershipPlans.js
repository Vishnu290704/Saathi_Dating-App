export const membershipPlans = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Essentials, beautifully done.',
    monthlyPrice: 499,
    yearlyPrice: 399,
    featured: false,
    features: [
      { text: '5 introductions daily', included: true },
      { text: 'AI recommendations', included: true },
      { text: 'Unlimited messages', included: true },
      { text: 'Read receipts', included: false },
      { text: 'Video calls', included: false },
      { text: 'Profile boost', included: false },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'For members who mean it.',
    monthlyPrice: 999,
    yearlyPrice: 799,
    featured: true,
    features: [
      { text: 'Unlimited likes', included: true },
      { text: 'AI recommendations', included: true },
      { text: 'Priority matching', included: true },
      { text: 'Unlimited messages', included: true },
      { text: 'Video calls', included: true },
      { text: 'Profile boost', included: true },
      { text: 'Incognito mode', included: true },
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    tagline: 'White-glove curation.',
    monthlyPrice: 1999,
    yearlyPrice: 1599,
    featured: false,
    features: [
      { text: 'Everything in Premium', included: true },
      { text: 'Travel mode', included: true },
      { text: 'Dedicated support', included: true },
      { text: 'Concierge introductions', included: true },
      { text: 'Members-only events', included: true },
    ],
  },
]

export const comparisonFeatures = [
  { id: 'likes', label: 'Unlimited Likes', starter: false, premium: true, elite: true },
  { id: 'messages', label: 'Unlimited Messages', starter: true, premium: true, elite: true },
  { id: 'video', label: 'Video Calls', starter: false, premium: true, elite: true },
  { id: 'priority', label: 'Priority Matching', starter: false, premium: true, elite: true },
  { id: 'ai', label: 'AI Recommendations', starter: true, premium: true, elite: true },
  { id: 'boost', label: 'Profile Boost', starter: false, premium: true, elite: true },
  { id: 'travel', label: 'Travel Mode', starter: false, premium: false, elite: true },
  { id: 'incognito', label: 'Incognito Mode', starter: false, premium: true, elite: true },
  { id: 'support', label: 'Dedicated Support', starter: false, premium: false, elite: true },
]

export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

export const yearlySavings = (monthlyPrice) => Math.round(monthlyPrice * 12 * 0.2)
