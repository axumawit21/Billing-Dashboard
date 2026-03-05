<template>
  <header class="h-auto border-b border-border dark:border-border-dark bg-card-bg dark:bg-card-dark shrink-0">
    <!-- Top Section -->
    <div class="flex items-center justify-between px-4 md:px-6 h-16">
      <!-- Mobile Menu Toggle -->
      <button
        class="lg:hidden p-2 rounded-lg text-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        @click="$emit('toggleMobileMenu')"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <!-- Top Tabs (desktop) -->
      <nav class="hidden md:flex items-center gap-1">
        <button
          v-for="tab in topTabs"
          :key="tab"
          :class="[
            'px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200',
            activeTopTab === tab
              ? 'text-text-primary dark:text-text-dark-primary font-bold border-b-2 border-primary'
              : 'text-text-secondary dark:text-text-dark-secondary hover:text-text-primary dark:hover:text-text-dark-primary'
          ]"
          @click="activeTopTab = tab"
        >
          {{ tab }}
        </button>
      </nav>

      <!-- Right Actions -->
      <div class="flex items-center gap-3">
        <!-- Search -->
        <div class="hidden sm:flex items-center relative">
          <svg class="w-4 h-4 absolute left-3 text-text-secondary dark:text-text-dark-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search..."
            class="input-base pl-9 w-44 lg:w-56 text-sm"
          />
        </div>

        <!-- Dark Mode Toggle -->
        <button
          class="p-2 rounded-lg text-text-secondary dark:text-text-dark-secondary hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
          @click="themeStore.toggleDarkMode()"
          :title="themeStore.darkMode ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          <svg v-if="!themeStore.darkMode" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
          <svg v-else class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </button>

        <!-- Notifications -->
        <button class="p-2 rounded-lg text-text-secondary dark:text-text-dark-secondary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full"></span>
        </button>

        <!-- User Profile -->
        <div class="flex items-center gap-2 pl-2 border-l border-border dark:border-border-dark">
          <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-yellow-600 flex items-center justify-center text-sm font-bold text-text-primary">
            {{ authStore.user.name.charAt(0) }}
          </div>
          <div class="hidden md:block">
            <p class="text-sm font-semibold text-text-primary dark:text-text-dark-primary leading-tight">
              {{ authStore.user.name }}
            </p>
            <p class="text-xs text-text-secondary dark:text-text-dark-secondary leading-tight">
              {{ authStore.currentRole }}
            </p>
          </div>
          <!-- Role Toggle -->
          <button
            @click="authStore.toggleRole()"
            class="text-xs px-2 py-1 rounded border border-border dark:border-border-dark text-text-secondary dark:text-text-dark-secondary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="Switch role"
          >
            {{ authStore.isAdmin ? '👑' : '👤' }}
          </button>
        </div>

        <!-- Language -->
        <div class="hidden lg:flex items-center gap-1 text-sm text-text-secondary dark:text-text-dark-secondary">
          <span>Eng</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useThemeStore } from '../../stores/themeStore.js'
import { useAuthStore } from '../../stores/authStore.js'

defineEmits(['toggleMobileMenu'])

const themeStore = useThemeStore()
const authStore = useAuthStore()

const topTabs = ['Billing', 'Human Resource', 'Payroll Management', 'Inventory Management', 'Accounting']
const activeTopTab = ref('Billing')
</script>
