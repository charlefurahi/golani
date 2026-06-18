<template>
  <!-- Overlay (mobile) -->
  <Transition name="overlay-fade">
    <div
      v-if="appStore.isSidebarOpen && !appStore.isSidebarPinned"
      class="sidebar-overlay"
      @click="appStore.closeSidebar()"
    />
  </Transition>

  <!-- Sidebar panel -->
  <Transition name="sidebar-slide">
    <aside
      v-if="appStore.isSidebarOpen || appStore.isSidebarPinned"
      class="golani-sidebar"
      :class="{ 'golani-sidebar--pinned': appStore.isSidebarPinned }"
      aria-label="Navigation sidebar"
    >
      <!-- ── Header ──────────────────────────────────────────── -->
      <div class="sidebar__header">
        <div class="sidebar__brand">
          <img src="@/assets/logos/logo.png" alt="GolaniSDA" class="sidebar__logo" />
          <div>
            <p class="sidebar__brand-name">GolaniSDA</p>
            <p class="sidebar__brand-sub">Seventh-Day Adventist</p>
          </div>
        </div>
        <div class="sidebar__header-actions">
          <!-- Pin (desktop only) -->
          <button
            @click="appStore.toggleSidebarPin()"
            class="sidebar__pin-btn"
            :class="{ 'sidebar__pin-btn--active': appStore.isSidebarPinned }"
            title="Pin sidebar"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/>
            </svg>
          </button>
          <!-- Close -->
          <button @click="appStore.closeSidebar()" class="sidebar__close-btn" title="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- ── Scrollable body ─────────────────────────────────── -->
      <div class="sidebar__body">

        <!-- Search -->
        <div class="sidebar__search-wrap">
          <svg class="sidebar__search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search pages..."
            class="sidebar__search"
            @keyup.enter="handleSearch"
          />
        </div>

        <!-- Main navigation -->
        <nav class="sidebar__nav">
          <p class="sidebar__nav-label">Main Menu</p>
          <RouterLink
            v-for="link in mainLinks"
            :key="link.to"
            :to="link.to"
            class="sidebar__nav-item"
            active-class="sidebar__nav-item--active"
            @click="handleNavClick"
          >
            <span class="sidebar__nav-icon">{{ link.icon }}</span>
            <span class="sidebar__nav-text">{{ link.label }}</span>
            <span v-if="link.badge" class="sidebar__nav-badge">{{ link.badge }}</span>
          </RouterLink>
        </nav>

        <!-- Ministry links -->
        <nav class="sidebar__nav">
          <p class="sidebar__nav-label">Ministries</p>
          <RouterLink
            v-for="link in ministryLinks"
            :key="link.to"
            :to="link.to"
            class="sidebar__nav-item"
            active-class="sidebar__nav-item--active"
            @click="handleNavClick"
          >
            <span class="sidebar__nav-icon">{{ link.icon }}</span>
            <span class="sidebar__nav-text">{{ link.label }}</span>
          </RouterLink>
        </nav>

        <!-- Give button -->
        <RouterLink to="/give" class="sidebar__give-btn" @click="handleNavClick">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          Give / Donate
        </RouterLink>

        <!-- Scripture of the day -->
        <div class="sidebar__scripture">
          <p class="sidebar__scripture-label">Scripture of the Day</p>
          <p class="sidebar__scripture-text">
            "I can do all things through Christ who strengthens me."
          </p>
          <p class="sidebar__scripture-ref">Philippians 4:13</p>
        </div>
      </div>

      <!-- ── Footer ──────────────────────────────────────────── -->
      <div class="sidebar__footer">
        <RouterLink to="/dashboard" class="sidebar__account-link" @click="handleNavClick">
          <div class="sidebar__account-avatar">
            <img src="@/assets/icons/user.png" alt="User" style="filter: invert(1); width: 18px; height: 18px;" />
          </div>
          <div class="sidebar__account-info">
            <p class="sidebar__account-name">My Account</p>
            <p class="sidebar__account-sub">Dashboard & Profile</p>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: rgba(255,255,255,0.4); margin-left: auto;">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </RouterLink>

        <div class="sidebar__footer-row">
          <!-- Social links -->
          <div class="sidebar__socials">
            <a href="#" class="sidebar__social" aria-label="Facebook">
              <img src="@/assets/icons/facebook.png" alt="Facebook" />
            </a>
            <a href="#" class="sidebar__social" aria-label="Instagram">
              <img src="@/assets/icons/instagram.png" alt="Instagram" />
            </a>
            <a href="#" class="sidebar__social" aria-label="YouTube">
              <img src="@/assets/icons/youtube.png" alt="YouTube" />
            </a>
          </div>
          <!-- Theme toggle -->
          <button @click="appStore.toggleTheme()" class="sidebar__theme-btn">
            <span v-if="appStore.isDark">☀️</span>
            <span v-else>🌙</span>
          </button>
        </div>
      </div>
    </aside>
  </Transition>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router   = useRouter()
const searchQuery = ref('')

const mainLinks = [
  { to: '/',              label: 'Home',          icon: '🏠' },
  { to: '/about',         label: 'About',         icon: '✝️' },
  { to: '/events',        label: 'Events',        icon: '📅' },
  { to: '/sermons',       label: 'Sermons',       icon: '🎙️' },
  { to: '/announcements', label: 'Announcements', icon: '📢' },
  { to: '/leadership',    label: 'Leadership',    icon: '👥' },
]

const ministryLinks = [
  { to: '/gallery',  label: 'Gallery',  icon: '🖼️' },
  { to: '/contact',  label: 'Contact',  icon: '✉️' },
]

function handleNavClick() {
  // On mobile, close after navigation
  if (window.innerWidth < 1024) {
    appStore.closeSidebar()
  }
}

function handleSearch() {
  if (searchQuery.value.trim()) {
    router.push({ path: '/events', query: { q: searchQuery.value } })
    searchQuery.value = ''
    if (window.innerWidth < 1024) appStore.closeSidebar()
  }
}
</script>

<style scoped>
/* ─── Overlay ──────────────────────────────────────────────── */
.sidebar-overlay {
  position: fixed;
  inset: 0;
  z-index: 150;
  background: rgba(0, 0, 0, 0.60);
  backdrop-filter: blur(3px);
}
.overlay-fade-enter-active, .overlay-fade-leave-active { transition: opacity 0.3s; }
.overlay-fade-enter-from, .overlay-fade-leave-to { opacity: 0; }

/* ─── Sidebar panel ────────────────────────────────────────── */
.golani-sidebar {
  position: fixed;
  top: 64px; /* below navbar */
  left: 0;
  bottom: 0;
  width: 280px;
  z-index: 151;
  background: linear-gradient(180deg, #0d2137 0%, #091826 100%);
  border-right: 1px solid rgba(201, 168, 76, 0.12);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.40);
}
.golani-sidebar--pinned {
  z-index: 50; /* behind navbar and overlays */
}

/* Slide transition */
.sidebar-slide-enter-active, .sidebar-slide-leave-active { transition: transform 0.3s cubic-bezier(0.4,0,0.2,1); }
.sidebar-slide-enter-from, .sidebar-slide-leave-to { transform: translateX(-100%); }

/* ─── Header ───────────────────────────────────────────────── */
.sidebar__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 16px 14px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  flex-shrink: 0;
}
.sidebar__brand {
  display: flex;
  align-items: center;
  gap: 10px;
}
.sidebar__logo {
  width: 36px;
  height: 36px;
  object-fit: contain;
  filter: brightness(0) invert(1);
}
.sidebar__brand-name {
  font-size: 0.9rem;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.1;
  font-family: 'Poppins', sans-serif;
}
.sidebar__brand-sub {
  font-size: 0.65rem;
  color: #f4d03f;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-family: 'Poppins', sans-serif;
}
.sidebar__header-actions { display: flex; align-items: center; gap: 4px; }

.sidebar__pin-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.10);
  color: rgba(255,255,255,0.45);
  cursor: pointer;
  transition: all 0.2s;
}
.sidebar__pin-btn--active {
  background: rgba(244,208,63,0.15);
  border-color: rgba(244,208,63,0.35);
  color: #f4d03f;
}
.sidebar__pin-btn:hover { background: rgba(244,208,63,0.12); color: #f4d03f; }

.sidebar__close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.10);
  color: rgba(255,255,255,0.55);
  cursor: pointer;
  transition: all 0.2s;
}
.sidebar__close-btn:hover { background: rgba(239,68,68,0.15); color: #f87171; border-color: rgba(239,68,68,0.30); }

/* ─── Body ─────────────────────────────────────────────────── */
.sidebar__body {
  flex: 1;
  overflow-y: auto;
  padding: 12px 10px;
  scrollbar-width: thin;
  scrollbar-color: rgba(201,168,76,0.2) transparent;
}
.sidebar__body::-webkit-scrollbar { width: 4px; }
.sidebar__body::-webkit-scrollbar-thumb { background: rgba(201,168,76,0.2); border-radius: 2px; }

/* ─── Search ───────────────────────────────────────────────── */
.sidebar__search-wrap {
  position: relative;
  margin-bottom: 14px;
}
.sidebar__search-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  width: 14px;
  height: 14px;
  color: rgba(255,255,255,0.35);
  pointer-events: none;
}
.sidebar__search {
  width: 100%;
  padding: 9px 12px 9px 32px;
  background: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.10);
  border-radius: 10px;
  font-size: 0.82rem;
  color: #ffffff;
  outline: none;
  font-family: 'Poppins', sans-serif;
  transition: border-color 0.2s;
}
.sidebar__search::placeholder { color: rgba(255,255,255,0.35); }
.sidebar__search:focus { border-color: rgba(244,208,63,0.35); background: rgba(255,255,255,0.09); }

/* ─── Nav section ──────────────────────────────────────────── */
.sidebar__nav { margin-bottom: 16px; }
.sidebar__nav-label {
  font-size: 0.63rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.30);
  padding: 4px 12px 8px;
  font-family: 'Poppins', sans-serif;
}
.sidebar__nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 11px;
  text-decoration: none;
  color: rgba(255,255,255,0.75);
  font-size: 0.855rem;
  font-weight: 500;
  transition: all 0.15s;
  font-family: 'Poppins', sans-serif;
  margin-bottom: 2px;
  position: relative;
}
.sidebar__nav-item:hover {
  background: rgba(244,208,63,0.08);
  color: #f4d03f;
}
.sidebar__nav-item--active {
  background: rgba(244,208,63,0.13) !important;
  color: #f4d03f !important;
  font-weight: 700;
}
.sidebar__nav-item--active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 60%;
  background: #f4d03f;
  border-radius: 0 2px 2px 0;
}
.sidebar__nav-icon {
  font-size: 1rem;
  width: 24px;
  text-align: center;
  flex-shrink: 0;
}
.sidebar__nav-text { flex: 1; }
.sidebar__nav-badge {
  background: rgba(244,208,63,0.20);
  color: #f4d03f;
  font-size: 0.65rem;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 100px;
}

/* ─── Give button ──────────────────────────────────────────── */
.sidebar__give-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  background: linear-gradient(135deg, #C9A84C, #f4d03f);
  color: #0d2137;
  font-size: 0.875rem;
  font-weight: 800;
  text-decoration: none;
  transition: all 0.2s;
  margin-bottom: 16px;
  font-family: 'Poppins', sans-serif;
}
.sidebar__give-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(201,168,76,0.40); }

/* ─── Scripture ────────────────────────────────────────────── */
.sidebar__scripture {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(201,168,76,0.15);
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 8px;
}
.sidebar__scripture-label {
  font-size: 0.60rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #C9A84C;
  margin-bottom: 6px;
  font-family: 'Poppins', sans-serif;
}
.sidebar__scripture-text {
  font-size: 0.80rem;
  color: rgba(255,255,255,0.70);
  line-height: 1.55;
  font-style: italic;
  margin-bottom: 4px;
  font-family: 'Cormorant Garamond', Georgia, serif;
}
.sidebar__scripture-ref {
  font-size: 0.70rem;
  color: #C9A84C;
  font-weight: 700;
  font-family: 'Poppins', sans-serif;
}

/* ─── Footer ───────────────────────────────────────────────── */
.sidebar__footer {
  border-top: 1px solid rgba(255,255,255,0.06);
  padding: 12px 10px;
  flex-shrink: 0;
}
.sidebar__account-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 12px;
  text-decoration: none;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  transition: all 0.2s;
  margin-bottom: 10px;
}
.sidebar__account-link:hover { background: rgba(244,208,63,0.08); border-color: rgba(244,208,63,0.20); }
.sidebar__account-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255,255,255,0.10);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.sidebar__account-name {
  font-size: 0.83rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.1;
  font-family: 'Poppins', sans-serif;
}
.sidebar__account-sub {
  font-size: 0.68rem;
  color: rgba(255,255,255,0.40);
  font-family: 'Poppins', sans-serif;
}
.sidebar__account-info { flex: 1; }

.sidebar__footer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 4px;
}
.sidebar__socials {
  display: flex;
  gap: 8px;
}
.sidebar__social {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}
.sidebar__social:hover { background: rgba(244,208,63,0.10); border-color: rgba(244,208,63,0.25); }
.sidebar__social img { width: 14px; height: 14px; object-fit: contain; filter: brightness(0) invert(0.7); }

.sidebar__theme-btn {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.08);
  cursor: pointer;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}
.sidebar__theme-btn:hover { background: rgba(244,208,63,0.12); border-color: rgba(244,208,63,0.25); }
</style>
