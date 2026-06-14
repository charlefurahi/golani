```vue
<template>
  <header
    :class="[
      'fixed top-0 inset-x-0 z-40 transition-all duration-500',
      isScrolled
        ? 'bg-white/95 dark:bg-navy-900/95 backdrop-blur-md shadow-md py-2'
        : 'bg-transparent py-4'
    ]"
  >
    <div class="container-custom flex items-center justify-between gap-4">

      <!-- ── Logo & Church Name ──────────────────────────────────── -->
      <RouterLink to="/" class="flex items-center gap-3 group shrink-0" @click="closeMenu">
        <img
          src="@/assets/logos/logo.png"
          alt="GolaniSDA Logo"
          class="h-10 w-auto object-contain transition-all duration-300"
          :class="isScrolled ? 'dark:brightness-0 dark:invert' : 'brightness-0 invert'"
        />
        <div class="leading-tight">
          <p
            :class="[
              'font-bold leading-none tracking-wide transition-colors text-base adventist-name',
              isScrolled ? 'text-navy-900 dark:text-white' : 'text-white'
            ]"
            style="font-family: 'Adventist Sans', 'Gill Sans', 'Trebuchet MS', sans-serif; letter-spacing:0.03em;"
          >
            Seventh - Day Adventist Church
          </p>
          <p
            :class="[
              'text-xs font-semibold leading-none mt-0.5 tracking-wider transition-colors adventist-sub',
              isScrolled ? 'text-[#c9a84c] dark:text-[#f4d03f]' : 'text-[#f4d03f]'
            ]"
            style="font-family: 'Adventist Sans', 'Gill Sans', 'Trebuchet MS', sans-serif; letter-spacing:0.1em; text-transform:uppercase;"
          >
            GOLANI
          </p>
        </div>
      </RouterLink>

      <!-- ── Desktop Nav ─────────────────────────────────────────── -->
      <nav class="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
        <RouterLink
          v-for="link in visibleNavLinks"
          :key="link.to"
          :to="link.to"
          class="nav-item"
          :class="isScrolled ? 'nav-item--scrolled' : 'nav-item--top'"
          active-class="nav-item--active"
        >
          {{ link.label }}
        </RouterLink>

        <!-- More dropdown -->
        <div v-if="overflowLinks.length" class="relative" ref="moreMenuRef">
          <button
            @click="moreMenuOpen = !moreMenuOpen"
            class="nav-item"
            :class="isScrolled ? 'nav-item--scrolled' : 'nav-item--top'"
          >
            More
            <svg class="w-3.5 h-3.5 opacity-70 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>

          <Transition name="fade">
            <div
              v-if="moreMenuOpen"
              class="absolute left-0 top-full mt-2 w-48 bg-white dark:bg-navy-800 rounded-2xl shadow-xl border border-gray-100 dark:border-navy-700 py-2 z-50"
            >
              <RouterLink
                v-for="link in overflowLinks"
                :key="link.to"
                :to="link.to"
                @click="moreMenuOpen = false"
                class="dropdown-item"
                active-class="dropdown-item--active"
              >
                {{ link.label }}
              </RouterLink>

              <RouterLink
                to="/give"
                @click="moreMenuOpen = false"
                class="dropdown-item"
              >
                Donate
              </RouterLink>
            </div>
          </Transition>
        </div>
      </nav>

      <!-- ── Desktop Actions ──────────────────────────────────────── -->
      <div class="hidden lg:flex items-center gap-2 shrink-0">
        <ThemeToggle :light="!isScrolled" />

        <!-- Constant User Icon -->
        <RouterLink
          to="/dashboard"
          :class="[
            'flex items-center justify-center w-9 h-9 rounded-xl border transition-all',
            isScrolled
              ? 'border-gray-200 dark:border-navy-600 text-gray-600 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-navy-800 hover:border-[#c9a84c] dark:hover:border-[#f4d03f]'
              : 'border-white/30 text-white hover:bg-white/10 hover:border-[#f4d03f]'
          ]"
          title="Account"
          aria-label="Account"
        >
          <img
            src="@/assets/icons/user.png"
            alt="Account"
            class="w-5 h-5 object-contain"
            :style="isScrolled ? 'filter: none; opacity: 0.75;' : 'filter: brightness(0) invert(1);'"
          />
        </RouterLink>
      </div>

      <!-- ── Mobile controls ─────────────────────────────────────── -->
      <div class="flex items-center gap-2 lg:hidden">
        <ThemeToggle :light="!isScrolled" />

        <RouterLink
          to="/dashboard"
          :class="[
            'flex items-center justify-center w-9 h-9 rounded-lg border transition-all',
            isScrolled ? 'border-gray-200 dark:border-navy-600 text-gray-600 dark:text-gray-300' : 'border-white/30 text-white'
          ]"
          aria-label="Account"
        >
          <img
            src="@/assets/icons/user.png"
            alt="Account"
            class="w-5 h-5 object-contain"
            :style="isScrolled ? 'filter: none; opacity: 0.7;' : 'filter: brightness(0) invert(1);'"
          />
        </RouterLink>

        <button
          @click="toggleMenu"
          :class="[
            'p-2 rounded-lg transition-colors',
            isScrolled
              ? 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-navy-800'
              : 'text-white hover:bg-white/10'
          ]"
          aria-label="Toggle menu"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!isMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- ── Mobile Menu ─────────────────────────────────────────────── -->
    <Transition name="fade-up">
      <div v-if="isMenuOpen" class="lg:hidden bg-white dark:bg-navy-900 border-t border-gray-100 dark:border-navy-700 shadow-xl">
        <div class="container-custom py-4 space-y-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            @click="closeMenu"
            class="mobile-nav-item"
            active-class="mobile-nav-item--active"
          >
            {{ link.label }}
          </RouterLink>

          <div class="pt-2 border-t border-gray-100 dark:border-navy-700 space-y-2">
            <RouterLink
              to="/give"
              @click="closeMenu"
              class="block btn-outline w-full text-center"
            >
              Donate
            </RouterLink>

            <RouterLink
              to="/dashboard"
              @click="closeMenu"
              class="block btn-outline w-full text-center"
            >
              Dashboard
            </RouterLink>

            <RouterLink
              v-if="authStore.isAdmin"
              to="/admin/dashboard"
              @click="closeMenu"
              class="block btn-primary w-full text-center"
            >
              Admin Panel
            </RouterLink>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'
import { useScroll } from '@/composables/useScroll'
import ThemeToggle from './ThemeToggle.vue'

const appStore = useAppStore()
const authStore = useAuthStore()

const { isMenuOpen } = storeToRefs(appStore)
const { toggleMenu, closeMenu } = appStore
const { isScrolled } = useScroll()

const moreMenuOpen = ref(false)
const moreMenuRef = ref(null)

const navLinks = [
  { to: '/',              label: 'Home' },
  { to: '/about',         label: 'About' },
  { to: '/leadership',    label: 'Leadership' },
  { to: '/events',        label: 'Events' },
  { to: '/sermons',       label: 'Sermons' },
  { to: '/announcements', label: 'Announcements' },
  { to: '/gallery',       label: 'Gallery' },
  { to: '/contact',       label: 'Contact' }
]

const visibleNavLinks = computed(() => navLinks.slice(0, 6))
const overflowLinks = computed(() => navLinks.slice(6))

function handleClickOutside(e) {
  if (moreMenuRef.value && !moreMenuRef.value.contains(e.target)) {
    moreMenuOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.nav-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 8px 14px;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.015em;
  white-space: nowrap;
  text-decoration: none;
  transition: color 0.2s ease, background-color 0.2s ease;
  position: relative;
}

.nav-item::after {
  content: '';
  position: absolute;
  bottom: 2px;
  left: 14px;
  right: 14px;
  height: 2px;
  border-radius: 2px;
  background: #f4d03f;
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.25s ease;
}

.nav-item:hover::after,
.nav-item--active::after {
  transform: scaleX(1);
}

.nav-item--top {
  color: rgba(255, 255, 255, 0.88);
}

.nav-item--top:hover {
  color: #f4d03f;
  background-color: rgba(244, 208, 63, 0.10);
}

.nav-item--top.nav-item--active {
  color: #f4d03f !important;
  font-weight: 700;
  background-color: rgba(244, 208, 63, 0.12);
}

.nav-item--scrolled {
  color: #374151;
}

.dark .nav-item--scrolled {
  color: #e5e7eb;
}

.nav-item--scrolled:hover {
  color: #c9a84c;
  background-color: rgba(201, 168, 76, 0.10);
}

.dark .nav-item--scrolled:hover {
  color: #f4d03f;
  background-color: rgba(244, 208, 63, 0.10);
}

.nav-item--scrolled.nav-item--active {
  color: #c9a84c !important;
  font-weight: 700;
  background-color: rgba(201, 168, 76, 0.10);
}

.dark .nav-item--scrolled.nav-item--active {
  color: #f4d03f !important;
  font-weight: 700;
  background-color: rgba(244, 208, 63, 0.10);
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  font-size: 0.875rem;
  color: #374151;
  text-decoration: none;
  transition: background-color 0.15s, color 0.15s;
  cursor: pointer;
  background: none;
  border: none;
  width: 100%;
  text-align: left;
}

.dark .dropdown-item {
  color: #e5e7eb;
}

.dropdown-item:hover {
  background-color: rgba(244, 208, 63, 0.08);
  color: #c9a84c;
}

.dark .dropdown-item:hover {
  background-color: rgba(244, 208, 63, 0.10);
  color: #f4d03f;
}

.dropdown-item--active {
  color: #c9a84c !important;
  background-color: rgba(244, 208, 63, 0.08) !important;
  font-weight: 600;
}

.dark .dropdown-item--active {
  color: #f4d03f !important;
  background-color: rgba(244, 208, 63, 0.10) !important;
}

.mobile-nav-item {
  display: block;
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  color: #374151;
  transition: background-color 0.15s, color 0.15s;
}

.dark .mobile-nav-item {
  color: #e5e7eb;
}

.mobile-nav-item:hover {
  background-color: rgba(244, 208, 63, 0.08);
  color: #c9a84c;
}

.dark .mobile-nav-item:hover {
  background-color: rgba(244, 208, 63, 0.10);
  color: #f4d03f;
}

.mobile-nav-item--active {
  background-color: rgba(244, 208, 63, 0.10) !important;
  color: #c9a84c !important;
  font-weight: 700;
}

.dark .mobile-nav-item--active {
  background-color: rgba(244, 208, 63, 0.12) !important;
  color: #f4d03f !important;
}

.adventist-name {
  font-size: 0.82rem;
  line-height: 1.1;
}

.adventist-sub {
  font-size: 0.72rem;
}
</style>
```
