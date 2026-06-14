import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAppStore }  from '@/stores/app'

// ── Layouts ──────────────────────────────────────────────────────────────────
const DefaultLayout = () => import('@/layouts/DefaultLayout.vue')
const AuthLayout    = () => import('@/layouts/AuthLayout.vue')
const AdminLayout   = () => import('@/layouts/AdminLayout.vue')

// ── Public pages ──────────────────────────────────────────────────────────────
const Home          = () => import('@/pages/Home.vue')
const About         = () => import('@/pages/About.vue')
const Events        = () => import('@/pages/Events.vue')
const EventDetail   = () => import('@/pages/EventDetail.vue')
const Sermons       = () => import('@/pages/Sermons.vue')
const SermonDetail  = () => import('@/pages/SermonDetail.vue')
const Announcements = () => import('@/pages/Announcements.vue')
const Gallery       = () => import('@/pages/Gallery.vue')
const Donations     = () => import('@/pages/Donations.vue')
const Contact       = () => import('@/pages/Contact.vue')
const Leadership    = () => import('@/pages/Leadership.vue')
const LeaderDetail  = () => import('@/pages/LeaderDetail.vue')
const NotFound      = () => import('@/pages/NotFound.vue')

// ── Auth pages ────────────────────────────────────────────────────────────────
const Login          = () => import('@/pages/auth/Login.vue')
const Register       = () => import('@/pages/auth/Register.vue')
const ForgotPassword = () => import('@/pages/auth/ForgotPassword.vue')
const ResetPassword  = () => import('@/pages/auth/ResetPassword.vue')
const AdminLogin     = () => import('@/pages/auth/AdminLogin.vue')

// ── User pages ───────────────────────────────────────────────────────────────
const UserDashboard      = () => import('@/pages/user/Dashboard.vue')

// ── Admin pages ───────────────────────────────────────────────────────────────
const AdminDashboard     = () => import('@/pages/admin/Dashboard.vue')
const AdminEvents        = () => import('@/pages/admin/Events.vue')
const AdminSermons       = () => import('@/pages/admin/Sermons.vue')
// NOTE: AdminGallery page does not exist yet — route redirects to Dashboard
// const AdminGallery    = () => import('@/pages/admin/Gallery.vue')  // ← FILE MISSING
const AdminAnnouncements = () => import('@/pages/admin/Announcements.vue')
const AdminUsers         = () => import('@/pages/admin/Users.vue')
const AdminSettings      = () => import('@/pages/admin/Settings.vue')
const AdminLeadership    = () => import('@/pages/admin/Leadership.vue')

// ─────────────────────────────────────────────────────────────────────────────
// Route definitions
// ─────────────────────────────────────────────────────────────────────────────
const routes = [

  // ── Public (DefaultLayout) ────────────────────────────────────────────────
  {
    path: '/',
    component: DefaultLayout,
    children: [
      {
        path: '',
        name: 'Home',
        component: Home,
        meta: { title: 'Home' }
      },
      {
        path: 'about',
        name: 'About',
        component: About,
        meta: { title: 'About Us' }
      },

      // ── Events ──────────────────────────────────────────────────────
      {
        path: 'events',
        name: 'Events',
        component: Events,
        meta: { title: 'Church Events' }
      },
      {
        path: 'events/:id',
        name: 'EventDetail',
        component: EventDetail,
        meta: { title: 'Event Details' },
        beforeEnter (to, _from, next) {
          const id = Number(to.params.id)
          Number.isInteger(id) && id > 0 ? next() : next({ name: 'NotFound' })
        }
      },

      // ── Sermons ─────────────────────────────────────────────────────
      {
        path: 'sermons',
        name: 'Sermons',
        component: Sermons,
        meta: { title: 'Sermons' }
      },
      {
        path: 'sermons/:id',
        name: 'SermonDetail',
        component: SermonDetail,
        meta: { title: 'Sermon' },
        beforeEnter (to, _from, next) {
          const id = Number(to.params.id)
          Number.isInteger(id) && id > 0 ? next() : next({ name: 'NotFound' })
        }
      },

      // ── Other public pages ───────────────────────────────────────────
      {
        path: 'announcements',
        name: 'Announcements',
        component: Announcements,
        meta: { title: 'Announcements' }
      },
      {
        path: 'gallery',
        name: 'Gallery',
        component: Gallery,
        meta: { title: 'Photo Gallery' }
      },
      {
        path: 'give',
        name: 'Donations',
        component: Donations,
        meta: { title: 'Give / Donate' }
      },
      // keep the old /donate URL working
      {
        path: 'donate',
        redirect: { name: 'Donations' }
      },
      {
        path: 'contact',
        name: 'Contact',
        component: Contact,
        meta: { title: 'Contact Us' }
      },
      {
        path: 'leadership',
        name: 'Leadership',
        component: Leadership,
        meta: { title: 'Church Leadership' }
      },
      {
        path: 'leadership/:id',
        name: 'LeaderDetail',
        component: LeaderDetail,
        meta: { title: 'Leader Profile' },
        beforeEnter (to, _from, next) {
          const id = Number(to.params.id)
          Number.isInteger(id) && id > 0 ? next() : next({ name: 'NotFound' })
        }
      }
    ]
  },

  // ── Auth (AuthLayout) ─────────────────────────────────────────────────────
  {
    path: '/auth',
    component: AuthLayout,
    meta: { guest: true },
    children: [
      { path: '', redirect: '/auth/login' },
      {
        path: 'login',
        name: 'Login',
        component: Login,
        meta: { title: 'Sign In', guest: true }
      },
      {
        path: 'register',
        name: 'Register',
        component: Register,
        meta: { title: 'Create Account', guest: true }
      },
      {
        path: 'forgot-password',
        name: 'ForgotPassword',
        component: ForgotPassword,
        meta: { title: 'Forgot Password', guest: true }
      },
      {
        path: 'reset-password',
        name: 'ResetPassword',
        component: ResetPassword,
        meta: { title: 'Reset Password', guest: true }
      }
    ]
  },

  // ── Admin Login (standalone, no AuthLayout wrapper) ───────────────────────
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: AdminLogin,
    meta: { title: 'Admin Sign In', guest: true }
  },

  // ── User Dashboard (authenticated, any role) ──────────────────────────────
  {
    path: '/dashboard',
    name: 'UserDashboard',
    component: UserDashboard,
    meta: { title: 'My Dashboard', requiresAuth: true }
  },

  // ── Admin (AdminLayout) ───────────────────────────────────────────────────
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      { path: '', redirect: { name: 'AdminDashboard' } },
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: AdminDashboard,
        meta: { title: 'Dashboard', requiresAuth: true, requiresAdmin: true }
      },
      {
        path: 'events',
        name: 'AdminEvents',
        component: AdminEvents,
        meta: { title: 'Manage Events', requiresAuth: true, requiresAdmin: true }
      },
      {
        path: 'sermons',
        name: 'AdminSermons',
        component: AdminSermons,
        meta: { title: 'Manage Sermons', requiresAuth: true, requiresAdmin: true }
      },
      {
        // Gallery admin page doesn't exist yet — redirect to dashboard
        // Create src/pages/admin/Gallery.vue to enable this properly
        path: 'gallery',
        name: 'AdminGallery',
        redirect: { name: 'AdminDashboard' }
      },
      {
        path: 'announcements',
        name: 'AdminAnnouncements',
        component: AdminAnnouncements,
        meta: { title: 'Manage Announcements', requiresAuth: true, requiresAdmin: true }
      },
      {
        path: 'leadership',
        name: 'AdminLeadership',
        component: AdminLeadership,
        meta: { title: 'Manage Leadership', requiresAuth: true, requiresAdmin: true }
      },
      {
        path: 'users',
        name: 'AdminUsers',
        component: AdminUsers,
        meta: { title: 'Manage Users', requiresAuth: true, requiresAdmin: true }
      },
      {
        path: 'settings',
        name: 'AdminSettings',
        component: AdminSettings,
        meta: { title: 'Settings', requiresAuth: true, requiresAdmin: true }
      }
    ]
  },

  // ── 404 ───────────────────────────────────────────────────────────────────
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
    meta: { title: 'Page Not Found' }
  }
]

// ─────────────────────────────────────────────────────────────────────────────
// Router instance
// ─────────────────────────────────────────────────────────────────────────────
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior (to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 80 }
    return { top: 0, behavior: 'smooth' }
  }
})

// ─────────────────────────────────────────────────────────────────────────────
// Navigation guards
// ─────────────────────────────────────────────────────────────────────────────
router.beforeEach((to, _from, next) => {
  // ── 1. Page title ──────────────────────────────────────────────────────────
  document.title = to.meta.title
    ? `${to.meta.title} — GolaniSDA`
    : 'GolaniSDA Church'

  // ── 2. Start loading indicator ─────────────────────────────────────────────
  try {
    const app = useAppStore()
    app.setLoading(true)
  } catch {
    // store not ready yet — safe to ignore
  }

  // ── 3. Auth checks ─────────────────────────────────────────────────────────
  let auth = null
  try {
    auth = useAuthStore()
  } catch {
    return next()
  }

  const isLoggedIn = auth?.isLoggedIn ?? false
  const isAdmin    = auth?.isAdmin    ?? false

  // Route requires a logged-in user
  if (to.meta.requiresAuth && !isLoggedIn) {
    return next({
      name: 'Login',
      query: { redirect: to.fullPath }
    })
  }

  // Route requires admin role — redirect to admin login
  if (to.meta.requiresAdmin && !isAdmin) {
    return next({ name: 'AdminLogin' })
  }

  // Guest-only route — redirect already logged-in users
  if (to.meta.guest && isLoggedIn) {
    const redirect = to.query?.redirect
    return next(typeof redirect === 'string' ? redirect : { name: 'Home' })
  }

  next()
})

router.afterEach(() => {
  try {
    const app = useAppStore()
    app.setLoading(false)
  } catch {
    // ignore
  }
})

// Handle chunk-load failures gracefully
router.onError((err) => {
  if (
    err?.message?.includes('Failed to fetch dynamically imported module') ||
    err?.message?.includes('Loading chunk') ||
    err?.message?.includes('Importing a module script failed')
  ) {
    console.warn('[router] Chunk load error — reloading page', err)
    window.location.reload()
  }
})

export default router
