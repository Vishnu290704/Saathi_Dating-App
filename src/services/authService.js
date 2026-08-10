const delay = (ms = 600) => new Promise((r) => setTimeout(r, ms))

const DEMO_OTP = '123456'

function makeUserId(phone, email) {
  const seed = (phone || email || 'user').replace(/\W/g, '').slice(-8) || 'user'
  return `uid-${seed}`
}

export async function sendOtp({ phone, email, channel = 'sms' }) {
  await delay(500)
  return {
    ok: true,
    channel,
    destination: phone || email,
    expiresIn: 120,
    _demoCode: DEMO_OTP,
  }
}

export async function verifyOtp({ code }) {
  await delay(400)
  if (String(code).trim() === DEMO_OTP) {
    return { ok: true, verified: true }
  }
  return { ok: false, message: 'Invalid code. Try 123456 for demo.' }
}

export async function login({ phone, email, password }) {
  await delay(600)
  if (!password || password.length < 4) {
    return { ok: false, message: 'Invalid credentials' }
  }
  const identifier = phone || email
  return {
    ok: true,
    requiresOtp: true,
    user: {
      id: makeUserId(phone, email),
      phone: phone || '',
      email: email || '',
    },
    identifier,
  }
}

export async function signup({ phone, email, password }) {
  await delay(700)
  if (!password || password.length < 6) {
    return { ok: false, message: 'Password must be at least 6 characters' }
  }
  return {
    ok: true,
    requiresOtp: true,
    needsOnboarding: true,
    user: {
      id: makeUserId(phone, email),
      phone,
      email,
    },
  }
}

export async function completeAuthSession(user) {
  await delay(200)
  return {
    ok: true,
    token: `jwt-${user.id}-${Date.now()}`,
    user,
  }
}

export async function forgotPassword({ email }) {
  await delay(500)
  return { ok: true, message: `Reset link sent to ${email}` }
}

export async function requestVoiceOtp({ phone }) {
  await delay(600)
  return { ok: true, message: `Calling ${phone} with your code`, _demoCode: DEMO_OTP }
}

export async function logoutApi() {
  await delay(200)
  return { ok: true }
}
