<template>
  <div class="flex h-screen overflow-hidden bg-surface dark:bg-surface-dark">
    <!-- Mobile Overlay -->
    <div
      v-if="mobileMenuOpen"
      class="fixed inset-0 bg-black/50 z-40 lg:hidden"
      @click="mobileMenuOpen = false"
    />

    <!-- Sidebar -->
    <TheSidebar
      :collapsed="themeStore.sidebarCollapsed"
      :mobileOpen="mobileMenuOpen"
      @toggle="themeStore.toggleSidebar()"
      @closeMobile="mobileMenuOpen = false"
    />

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-w-0 overflow-hidden lg:ml-3">
      <TheTopBar @toggleMobileMenu="mobileMenuOpen = !mobileMenuOpen" />

      <main class="flex-1 overflow-y-auto p-6 md:p-8 scrollbar-thin">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useThemeStore } from '../../stores/themeStore.js'
import TheSidebar from './TheSidebar.vue'
import TheTopBar from './TheTopBar.vue'

const themeStore = useThemeStore()
const mobileMenuOpen = ref(false)
</script>
