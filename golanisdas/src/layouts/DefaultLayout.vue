<template>
  <div class="default-layout" :class="{ 'default-layout--sidebar-pinned': appStore.isSidebarPinned }">
    <Navbar />
    <AppSidebar />
    <main class="default-layout__main">
      <RouterView v-slot="{ Component, route }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import { useAppStore } from '@/stores/app'
import Navbar    from '@/components/common/Navbar.vue'
import AppSidebar from '@/components/common/AppSidebar.vue'
import AppFooter from '@/components/common/AppFooter.vue'

const appStore = useAppStore()
</script>

<style>
.default-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #fff;
}
.dark .default-layout { background: #060d1a; }

.default-layout__main {
  flex: 1;
  padding-top: 64px; /* height of fixed navbar */
  transition: margin-left 0.3s cubic-bezier(0.4,0,0.2,1);
}

/* When sidebar is pinned on desktop, push content right */
@media (min-width: 1024px) {
  .default-layout--sidebar-pinned .default-layout__main {
    margin-left: 280px;
  }
}

/* Page transition */
.page-enter-active,
.page-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.page-enter-from  { opacity: 0; transform: translateY(8px); }
.page-leave-to    { opacity: 0; transform: translateY(-4px); }
</style>
