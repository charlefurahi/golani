<template>
  <!-- Always dark-navy header — never changes on scroll -->
  <header class="golani-navbar">
    <div class="container-custom golani-navbar__inner">

      <!-- ── Sidebar toggle (all screen sizes) ─────────────────── -->
      <button
        @click="appStore.toggleSidebar()"
        class="golani-navbar__sidebar-btn"
        aria-label="Toggle sidebar"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
          <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
        </svg>
      </button>

      <!-- ── Logo & Church Name ──────────────────────────────── -->
      <RouterLink to="/" class="golani-navbar__brand" @click="appStore.closeMenu()">
        <img src="@/assets/logos/logo.png" alt="GolaniSDA Logo" class="golani-navbar__logo" />
        <div class="golani-navbar__brand-text">
          <span class="golani-navbar__church-name">Seventh-Day Adventist Church</span>
          <span class="golani-navbar__church-sub">GOLANI</span>
        </div>
      </RouterLink>

      <!-- ── Desktop Nav Links ──────────────────────────────── -->
      <nav class="golani-navbar__desktop-nav" aria-label="Main navigation">
        <RouterLink
          v-for="link in visibleNavLinks"
          :key="link.to"
          :to="link.to"
          class="golani-nav-link"
          active-class="golani-nav-link--active"
        >{{ link.label }}</RouterLink>

        <!-- More dropdown -->
        <div v-if="overflowLinks.length" class="golani-more-menu" ref="moreMenuRef">
          <button @click="moreOpen = !moreOpen" class="golani-nav-link golani-nav-link--more">
            More
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>
          <Transition name="dropdown">
            <div v-if="moreOpen" class="golani-dropdown">
              <RouterLink
                v-for="link in overflowLinks" :key="link.to" :to="link.to"
                @click="moreOpen = false" class="golani-dropdown__item"
              >{{ link.label }}</RouterLink>
            </div>
          </Transition>
        </div>
      </nav>

      <!-- ── Desktop Actions ────────────────────────────────── -->
      <div class="golani-navbar__actions">
        <!-- Donate button -->
        <RouterLink to="/give" class="golani-donate-btn">Give</RouterLink>

        <!-- Account -->
        <RouterLink to="/dashboard" class="golani-account-btn" aria-label="Account">
          <img src="@/assets/icons/user.png" alt="Account" class="golani-account-btn__icon" />
        </RouterLink>

        <!-- Theme Toggle -->
        <button @click="appStore.toggleTheme()" class="golani-theme-btn" :aria-label="appStore.isDark ? 'Light mode' : 'Dark mode'">
          <svg v-if="appStore.isDark" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>
          <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        </button>
      </div>

      <!-- ── Mobile hamburger ───────────────────────────────── -->
      <div class="golani-navbar__mobile-actions">
        <RouterLink to="/dashboard" class="golani-account-btn" aria-label="Account">
          <img src="@/assets/icons/user.png" alt="Account" class="golani-account-btn__icon" />
        </RouterLink>
        <button
          @click="appStore.toggleMenu()"
          class="golani-mobile-hamburger"
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line v-if="!appStore.isMenuOpen" x1="3" y1="6"  x2="21" y2="6"/>
            <line v-if="!appStore.isMenuOpen" x1="3" y1="12" x2="21" y2="12"/>
            <line v-if="!appStore.isMenuOpen" x1="3" y1="18" x2="21" y2="18"/>
            <line v-if="appStore.isMenuOpen"  x1="18" y1="6" x2="6"  y2="18"/>
            <line v-if="appStore.isMenuOpen"  x1="6"  y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- ── Mobile Dropdown Menu ──────────────────────────────── -->
    <Transition name="mobile-menu">
      <div v-if="appStore.isMenuOpen" class="golani-mobile-menu">
        <nav class="golani-mobile-menu__nav">
          <RouterLink
            v-for="link in navLinks" :key="link.to" :to="link.to"
            @click="appStore.closeMenu()"
            class="golani-mobile-nav-item"
            active-class="golani-mobile-nav-item--active"
          >
            <component :is="'span'" class="golani-mobile-nav-item__icon">{{ link.icon }}</component>
            {{ link.label }}
          </RouterLink>
        </nav>
        <div class="golani-mobile-menu__footer">
          <RouterLink to="/give" @click="appStore.closeMenu()" class="golani-mobile-donate">
            💛 Give / Donate
          </RouterLink>
          <RouterLink to="/dashboard" @click="appStore.closeMenu()" class="golani-mobile-dashboard">
            My Account
          </RouterLink>
          <button @click="appStore.toggleTheme(); appStore.closeMenu()" class="golani-mobile-theme">
            {{ appStore.isDark ? '☀️ Light Mode' : '🌙 Dark Mode' }}
          </button>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const moreOpen  = ref(false)
const moreMenuRef = ref(null)

const navLinks = [
  { to: '/',              label: 'Home',          icon: '🏠' },
  { to: '/about',         label: 'About',         icon: '✝️' },
  { to: '/leadership',    label: 'Leadership',    icon: '👥' },
  { to: '/events',        label: 'Events',        icon: '📅' },
  { to: '/sermons',       label: 'Sermons',       icon: '🎙️' },
  { to: '/announcements', label: 'Announcements', icon: '📢' },
  { to: '/gallery',       label: 'Gallery',       icon: '🖼️' },
  { to: '/contact',       label: 'Contact',       icon: '✉️' },
]

const visibleNavLinks = computed(() => navLinks.slice(0, 6))
const overflowLinks   = computed(() => navLinks.slice(6))

function handleOutsideClick(e) {
  if (moreMenuRef.value && !moreMenuRef.value.contains(e.target)) {
    moreOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', handleOutsideClick))
onUnmounted(() => document.removeEventListener('click', handleOutsideClick))
</script>

<style scoped>
/* ─── Navbar shell — always dark navy, no scroll change ────── */
.golani-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: #0d2137;
  border-bottom: 1px solid rgba(201, 168, 76, 0.15);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.35);
}

.golani-navbar__inner {
  display: flex;
  align-items: center;
  height: 64px;
  gap: 8px;
}

/* ─── Sidebar toggle ─────────────────────────────────────── */
.golani-navbar__sidebar-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.10);
  color: rgba(255,255,255,0.80);
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  flex-shrink: 0;
}
.golani-navbar__sidebar-btn:hover {
  background: rgba(201,168,76,0.15);
  color: #f4d03f;
  border-color: rgba(201,168,76,0.30);
}

/* ─── Brand / Logo ────────────────────────────────────────── */
.golani-navbar__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}
.golani-navbar__logo {
  height: 38px;
  width: auto;
  object-fit: contain;
  filter: brightness(0) invert(1);
}
.golani-navbar__brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1;
}
.golani-navbar__church-name {
  font-size: 0.78rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.02em;
  white-space: nowrap;
  font-family: 'Poppins', sans-serif;
}
.golani-navbar__church-sub {
  font-size: 0.70rem;
  font-weight: 800;
  color: #f4d03f;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-top: 2px;
  font-family: 'Poppins', sans-serif;
}

/* ─── Desktop nav ─────────────────────────────────────────── */
.golani-navbar__desktop-nav {
  display: none;
  align-items: center;
  gap: 2px;
  flex: 1;
  justify-content: center;
}
@media (min-width: 1024px) {
  .golani-navbar__desktop-nav { display: flex; }
}

.golani-nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 7px 13px;
  border-radius: 9px;
  font-size: 0.855rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.2s, background 0.2s;
  font-family: 'Poppins', sans-serif;
}
.golani-nav-link::after {
  content: '';
  position: absolute;
  bottom: 3px;
  left: 13px;
  right: 13px;
  height: 2px;
  border-radius: 2px;
  background: #f4d03f;
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.22s ease;
}
.golani-nav-link:hover {
  color: #f4d03f;
  background: rgba(244, 208, 63, 0.10);
}
.golani-nav-link:hover::after {
  transform: scaleX(1);
}
.golani-nav-link--active {
  color: #f4d03f !important;
  font-weight: 700;
  background: rgba(244, 208, 63, 0.12) !important;
}
.golani-nav-link--active::after {
  transform: scaleX(1) !important;
}
.golani-nav-link--more {
  gap: 4px;
  cursor: pointer;
  background: none;
  border: none;
  font-family: 'Poppins', sans-serif;
}

/* ─── More dropdown ──────────────────────────────────────── */
.golani-more-menu { position: relative; }
.golani-dropdown {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 180px;
  background: #0d2137;
  border: 1px solid rgba(255,255,255,0.10);
  border-radius: 14px;
  padding: 6px;
  z-index: 200;
  box-shadow: 0 8px 32px rgba(0,0,0,0.40);
}
.golani-dropdown__item {
  display: block;
  padding: 9px 14px;
  font-size: 0.84rem;
  font-weight: 500;
  color: rgba(255,255,255,0.80);
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.15s;
  font-family: 'Poppins', sans-serif;
}
.golani-dropdown__item:hover { background: rgba(244,208,63,0.10); color: #f4d03f; }

/* Dropdown transition */
.dropdown-enter-active, .dropdown-leave-active { transition: opacity .15s, transform .15s; }
.dropdown-enter-from, .dropdown-leave-to { opacity: 0; transform: translateY(-6px); }

/* ─── Actions ─────────────────────────────────────────────── */
.golani-navbar__actions {
  display: none;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
@media (min-width: 1024px) {
  .golani-navbar__actions { display: flex; }
}

.golani-donate-btn {
  padding: 7px 16px;
  border-radius: 20px;
  background: #f4d03f;
  color: #0d2137;
  font-size: 0.82rem;
  font-weight: 800;
  text-decoration: none;
  letter-spacing: 0.02em;
  transition: all 0.2s;
  font-family: 'Poppins', sans-serif;
}
.golani-donate-btn:hover { background: #e8c830; box-shadow: 0 4px 14px rgba(244,208,63,0.40); transform: translateY(-1px); }

.golani-account-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,0.18);
  background: rgba(255,255,255,0.06);
  text-decoration: none;
  transition: all 0.2s;
}
.golani-account-btn:hover { background: rgba(244,208,63,0.12); border-color: rgba(244,208,63,0.40); }
.golani-account-btn__icon { width: 18px; height: 18px; object-fit: contain; filter: brightness(0) invert(1); }

.golani-theme-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.06);
  color: rgba(255,255,255,0.75);
  cursor: pointer;
  transition: all 0.2s;
}
.golani-theme-btn:hover { background: rgba(244,208,63,0.12); color: #f4d03f; border-color: rgba(244,208,63,0.30); }

/* ─── Mobile controls ─────────────────────────────────────── */
.golani-navbar__mobile-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}
@media (min-width: 1024px) {
  .golani-navbar__mobile-actions { display: none; }
}

.golani-mobile-hamburger {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  color: rgba(255,255,255,0.90);
  cursor: pointer;
  transition: all 0.2s;
}
.golani-mobile-hamburger:hover { background: rgba(244,208,63,0.12); color: #f4d03f; }

/* ─── Mobile menu dropdown ────────────────────────────────── */
.golani-mobile-menu {
  background: #0a1e35;
  border-top: 1px solid rgba(201,168,76,0.12);
  padding: 12px 16px 16px;
}
@media (min-width: 1024px) {
  .golani-mobile-menu { display: none; }
}

.golani-mobile-menu__nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 14px;
}
.golani-mobile-nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 500;
  color: rgba(255,255,255,0.80);
  text-decoration: none;
  transition: all 0.15s;
  font-family: 'Poppins', sans-serif;
}
.golani-mobile-nav-item:hover { background: rgba(244,208,63,0.10); color: #f4d03f; }
.golani-mobile-nav-item--active { background: rgba(244,208,63,0.12); color: #f4d03f; font-weight: 700; }
.golani-mobile-nav-item__icon { font-size: 1rem; width: 22px; text-align: center; flex-shrink: 0; }

.golani-mobile-menu__footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid rgba(255,255,255,0.08);
}
.golani-mobile-donate {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  border-radius: 12px;
  background: #f4d03f;
  color: #0d2137;
  font-weight: 800;
  font-size: 0.875rem;
  text-decoration: none;
  transition: all 0.2s;
}
.golani-mobile-donate:hover { background: #e8c830; }
.golani-mobile-dashboard {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 11px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.15);
  color: rgba(255,255,255,0.80);
  font-weight: 600;
  font-size: 0.875rem;
  text-decoration: none;
  transition: all 0.2s;
}
.golani-mobile-dashboard:hover { border-color: rgba(244,208,63,0.35); color: #f4d03f; }
.golani-mobile-theme {
  background: none;
  border: none;
  color: rgba(255,255,255,0.55);
  font-size: 0.825rem;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: color 0.2s;
  font-family: 'Poppins', sans-serif;
}
.golani-mobile-theme:hover { color: #f4d03f; }

/* ─── Menu transition ─────────────────────────────────────── */
.mobile-menu-enter-active, .mobile-menu-leave-active { transition: all 0.25s ease; }
.mobile-menu-enter-from, .mobile-menu-leave-to { opacity: 0; transform: translateY(-10px); }
</style>
