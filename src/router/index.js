import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import { useAuthStore } from '@/stores/auth'
import { useProfileStore } from '@/stores/profile'

const Placeholder = {
  props: { title: { type: String, default: 'Coming soon' } },
  template: `
    <section class="container" style="padding: 6rem 0; text-align: center;">
      <h1 style="font-family: var(--font-display); font-size: var(--text-xl); margin-bottom: 0.75rem;">
        {{ title }}
      </h1>
      <p style="color: var(--color-gray);">This page will be crafted next.</p>
    </section>
  `,
}

const appMeta = (title) => ({
  title,
  appShell: true,
  requiresAuth: true,
  requiresProfile: true,
})

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 80 }
    }
    return { top: 0 }
  },
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/pages/auth/Login.vue'),
      meta: { title: 'Login — Saathi', guestOnly: true },
    },
    {
      path: '/signup',
      name: 'signup',
      component: () => import('@/pages/auth/Signup.vue'),
      meta: { title: 'Sign Up — Saathi', guestOnly: true },
    },
    {
      path: '/forgot-password',
      name: 'forgot-password',
      component: () => import('@/pages/auth/ForgotPassword.vue'),
      meta: { title: 'Forgot Password — Saathi', guestOnly: true },
    },
    {
      path: '/otp',
      name: 'otp',
      component: () => import('@/pages/auth/OtpVerify.vue'),
      meta: { title: 'Verify OTP — Saathi' },
    },
    {
      path: '/onboarding',
      redirect: '/onboarding/1',
    },
    {
      path: '/onboarding/:step?',
      name: 'onboarding',
      component: () => import('@/pages/Onboarding.vue'),
      meta: {
        title: 'Onboarding — Saathi',
        requiresAuth: true,
        requiresIncompleteProfile: true,
      },
    },
    {
      path: '/discover',
      name: 'discover',
      component: () => import('@/pages/Discover.vue'),
      meta: appMeta('Discover — Saathi'),
    },
    {
      path: '/matches',
      name: 'matches',
      component: () => import('@/pages/Matches.vue'),
      meta: appMeta('Matches — Saathi'),
    },
    {
      path: '/messages',
      name: 'messages',
      component: () => import('@/pages/Chat.vue'),
      meta: appMeta('Messages — Saathi'),
    },
    {
      path: '/likes',
      name: 'likes',
      component: () => import('@/pages/Likes.vue'),
      meta: appMeta('Likes — Saathi'),
    },
    {
      path: '/saved',
      name: 'saved',
      component: () => import('@/pages/Saved.vue'),
      meta: appMeta('Saved — Saathi'),
    },
    {
      path: '/profile/edit',
      name: 'profile-edit',
      component: () => import('@/pages/EditProfile.vue'),
      meta: appMeta('Edit Profile — Saathi'),
    },
    {
      path: '/profile/:id',
      name: 'profile-details',
      component: () => import('@/pages/ProfileDetails.vue'),
      meta: appMeta('Profile — Saathi'),
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('@/pages/Profile.vue'),
      meta: appMeta('My Profile — Saathi'),
    },
    {
      path: '/notifications',
      name: 'notifications',
      component: () => import('@/pages/Notifications.vue'),
      meta: appMeta('Notifications — Saathi'),
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('@/pages/Settings.vue'),
      meta: appMeta('Settings — Saathi'),
    },
    {
      path: '/payment',
      name: 'payment',
      component: () => import('@/pages/Payment.vue'),
      meta: appMeta('Payment — Saathi'),
    },
    {
      path: '/safety-center',
      name: 'safety-center',
      component: () => import('@/pages/Safety.vue'),
      meta: appMeta('Safety Center — Saathi'),
    },
    {
      path: '/',
      component: MainLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/pages/Home.vue'),
          meta: { title: 'Saathi — Premium AI Dating' },
        },
        {
          path: 'membership',
          name: 'membership',
          component: () => import('@/pages/Membership.vue'),
          meta: { title: 'Membership — Saathi' },
        },
        {
          path: 'how-it-works',
          name: 'how-it-works',
          component: Placeholder,
          props: { title: 'How it Works' },
          meta: { title: 'How it Works — Saathi' },
        },
        {
          path: 'success-stories',
          name: 'success-stories',
          component: Placeholder,
          props: { title: 'Success Stories' },
          meta: { title: 'Success Stories — Saathi' },
        },
        {
          path: 'about',
          name: 'about',
          component: Placeholder,
          props: { title: 'About Saathi' },
          meta: { title: 'About — Saathi' },
        },
        {
          path: 'contact',
          name: 'contact',
          component: Placeholder,
          props: { title: 'Contact' },
          meta: { title: 'Contact — Saathi' },
        },
        {
          path: 'match',
          redirect: '/matches',
        },
        {
          path: 'careers',
          name: 'careers',
          component: Placeholder,
          props: { title: 'Careers' },
          meta: { title: 'Careers — Saathi' },
        },
        {
          path: 'help',
          name: 'help',
          component: Placeholder,
          props: { title: 'Help Center' },
          meta: { title: 'Help Center — Saathi' },
        },
        {
          path: 'safety',
          redirect: '/safety-center',
        },
        {
          path: 'privacy',
          name: 'privacy',
          component: Placeholder,
          props: { title: 'Privacy' },
          meta: { title: 'Privacy — Saathi' },
        },
        {
          path: 'terms',
          name: 'terms',
          component: Placeholder,
          props: { title: 'Terms of Service' },
          meta: { title: 'Terms — Saathi' },
        },
        {
          path: 'cookies',
          name: 'cookies',
          component: Placeholder,
          props: { title: 'Cookie Policy' },
          meta: { title: 'Cookies — Saathi' },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  const profile = useProfileStore()
  const loggedIn = auth.isAuthenticated
  const complete = profile.isComplete

  if (to.meta.guestOnly && loggedIn) {
    return complete
      ? { name: 'discover' }
      : { name: 'onboarding', params: { step: '1' } }
  }

  if (to.meta.requiresAuth && !loggedIn) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (to.meta.requiresProfile && loggedIn && !complete) {
    return { name: 'onboarding', params: { step: '1' } }
  }

  if (to.meta.requiresIncompleteProfile && loggedIn && complete) {
    return { name: 'discover' }
  }

  if (to.name === 'otp' && !auth.pendingAuth && !loggedIn) {
    return { name: 'login' }
  }

  return true
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
