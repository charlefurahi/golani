<template>
  <header :class="['fixed top-0 inset-x-0 z-50 transition-all duration-300',
    isScrolled ? 'bg-white/95 dark:bg-navy-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent']">
    <div class="container-custom">
      <nav class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-3 flex-shrink-0" @click="closeMenu">
          <div class="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-primary">
            <span class="font-accent text-white text-lg md:text-xl font-bold">G</span>
          </div>
          <div class="hidden xs:block">
            <p :class="['font-heading font-bold text-lg leading-tight transition-colors',
              isScrolled || !isHomePage ? 'text-navy-900 dark:text-white' : 'text-white']">
              GolaniSDA
            </p>
            <p :class="['font-accent text-[10px] tracking-[0.2em] uppercase transition-colors',
              isScrolled || !isHomePage ? 'text-blue-700 dark:text-blue-500' : 'text-blue-400']">
              House of Faith
            </p>
          </div>
        </RouterLink>

        <!-- Desktop Nav -->
        <ul class="hidden lg:flex items-center gap-1">
          <li v-for="link in navLinks" :key="link.to">
            <RouterLink :to="link.to"
              :class="['nav-link px-3 py-2 rounded-lg hover:bg-primary-50 dark:hover:bg-navy-800 transition-all',
                isScrolled || !isHomePage ? '' : 'text-white/90 hover:text-white hover:bg-white/10 dark:text-white/90']">
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>

        <!-- Right side -->
        <div class="flex items-center gap-2 md:gap-3">
          <ThemeToggle :light="!isScrolled && isHomePage" />
          <RouterLink to="/give" class="hidden md:flex btn btn-primary btn-sm animate-pulse">Give Now</RouterLink>

          <!-- User menu (authenticated) -->
          <div v-if="authStore.isLoggedIn" class="relative hidden md:block" ref="userMenuRef">
            <button @click="userMenuOpen = !userMenuOpen"
              :class="['flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all text-sm font-medium border',
                isScrolled || !isHomePage
                  ? 'border-gray-200 dark:border-navy-600 text-navy-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-navy-800'
                  : 'border-white/20 text-white hover:bg-white/10']">
              <div class="w-7 h-7 bg-primary-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {{ initials }}
              </div>
              <span class="max-w-[100px] truncate">{{ authStore.user?.first_name }}</span>
              <svg class="w-3 h-3 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            <!-- Dropdown -->
            <Transition name="fade">
              <div v-if="userMenuOpen"
                class="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-navy-800 rounded-2xl shadow-xl border border-gray-100 dark:border-navy-700 py-2 z-50">
                <div class="px-4 py-2 border-b border-gray-100 dark:border-navy-700">
                  <p class="font-semibold text-sm text-navy-800 dark:text-white">{{ authStore.fullName }}</p>
                  <p class="text-xs text-gray-400 truncate">{{ authStore.user?.email }}</p>
                </div>
                <RouterLink to="/dashboard" @click="userMenuOpen = false"
                  class="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-navy-700 transition-colors">
                  🏠 My Dashboard
                </RouterLink>
                <RouterLink v-if="authStore.isAdmin" to="/admin/dashboard" @click="userMenuOpen = false"
                  class="flex items-center gap-2 px-4 py-2.5 text-sm text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-navy-700 transition-colors">
                  👑 Admin Panel
                </RouterLink>
                <button @click="logout"
                  class="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-navy-700 transition-colors border-t border-gray-100 dark:border-navy-700 mt-1">
                  🚪 Sign Out
                </button>
              </div>
            </Transition>
          </div>

          <!-- Auth buttons (guest) -->
          <RouterLink v-else to="/auth/login"
            :class="['hidden md:flex btn btn-sm border transition-all text-sm font-medium',
              isScrolled || !isHomePage
                ? 'border-primary-500 text-primary-600 hover:bg-primary-500 hover:text-white dark:border-primary-400 dark:text-primary-400 dark:hover:bg-primary-500 dark:hover:text-white'
                : 'border-white/40 text-white hover:bg-white/15']">
            Sign In
          </RouterLink>

          <!-- Mobile hamburger -->
          <button @click="toggleMenu" class="lg:hidden p-2 rounded-lg transition-colors"
            :class="isScrolled || !isHomePage ? 'text-navy-800 dark:text-white hover:bg-gray-100 dark:hover:bg-navy-800' : 'text-white hover:bg-white/10'"
            aria-label="Toggle menu">
            <div class="w-6 flex flex-col gap-1.5">
              <span :class="['h-0.5 bg-current transition-all duration-300 origin-center', isMenuOpen ? 'rotate-45 translate-y-2' : '']" />
              <span :class="['h-0.5 bg-current transition-all duration-300', isMenuOpen ? 'opacity-0 scale-x-0' : '']" />
              <span :class="['h-0.5 bg-current transition-all duration-300 origin-center', isMenuOpen ? '-rotate-45 -translate-y-2' : '']" />
            </div>
          </button>
        </div>
      </nav>
    </div>

    <!-- Mobile Menu -->
    <Transition name="slide-left">
      <div v-if="isMenuOpen" class="lg:hidden fixed inset-0 top-16 bg-white dark:bg-navy-900 z-50 overflow-y-auto">
        <div class="container-custom py-6">
          <ul class="flex flex-col gap-1">
            <li v-for="link in navLinks" :key="link.to">
              <RouterLink :to="link.to" @click="closeMenu"
                class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-primary-50 dark:hover:bg-navy-800 font-medium transition-colors">
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
          <div class="mt-6 pt-6 border-t border-gray-100 dark:border-navy-700 flex flex-col gap-3">
            <RouterLink to="/give" @click="closeMenu" class="btn btn-primary w-full justify-center">Give Now</RouterLink>
            <template v-if="authStore.isLoggedIn">
              <RouterLink to="/dashboard" @click="closeMenu" class="btn btn-outline w-full justify-center">My Dashboard</RouterLink>
              <RouterLink v-if="authStore.isAdmin" to="/admin/dashboard" @click="closeMenu" class="btn btn-primary w-full justify-center">Admin Panel</RouterLink>
              <button @click="logout; closeMenu()" class="btn btn-ghost w-full justify-center text-red-500">Sign Out</button>
            </template>
            <template v-else>
              <RouterLink to="/auth/login" @click="closeMenu" class="btn btn-outline w-full justify-center">Sign In</RouterLink>
            </template>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import ThemeToggle from './ThemeToggle.vue'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'

const appStore = useAppStore()
const authStore = useAuthStore()
const router = useRouter()
const { isMenuOpen } = storeToRefs(appStore)
const { toggleMenu, closeMenu } = appStore

const route = useRoute()
const isScrolled = ref(false)
const isHomePage = computed(() => route.path === '/')
const userMenuOpen = ref(false)
const userMenuRef = ref(null)

const initials = computed(() => {
  const u = authStore.user
  if (!u) return 'U'
  return `${u.first_name?.[0] || ''}${u.last_name?.[0] || ''}`.toUpperCase() || 'U'
})

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/leadership', label: 'Leadership' },
  { to: '/events', label: 'Events' },
  { to: '/sermons', label: 'Sermons' },
  { to: '/announcements', label: 'Announcements' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' }
]

async function logout() {
  userMenuOpen.value = false
  await authStore.logout()
  router.push('/')
}

function handleClickOutside(e) {
  if (userMenuRef.value && !userMenuRef.value.contains(e.target)) {
    userMenuOpen.value = false
  }
}

const handleScroll = () => { isScrolled.value = window.scrollY > 50 }
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  document.addEventListener('click', handleClickOutside)
})
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('click', handleClickOutside)
})
</script>
