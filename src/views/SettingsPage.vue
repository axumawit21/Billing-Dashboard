<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-text-primary dark:text-text-dark-primary">Settings</h1>

    <div class="card max-w-2xl">
      <h2 class="text-lg font-semibold text-text-primary dark:text-text-dark-primary mb-4">Appearance</h2>
      <div class="flex items-center justify-between py-3 border-b border-border dark:border-border-dark">
        <div>
          <p class="text-sm font-medium text-text-primary dark:text-text-dark-primary">Dark Mode</p>
          <p class="text-xs text-text-secondary dark:text-text-dark-secondary">Toggle dark/light theme</p>
        </div>
        <button
          @click="themeStore.toggleDarkMode()"
          :class="[
            'relative w-12 h-6 rounded-full transition-colors duration-300',
            themeStore.darkMode ? 'bg-primary' : 'bg-gray-300'
          ]"
        >
          <span
            :class="[
              'absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300',
              themeStore.darkMode ? 'translate-x-6' : ''
            ]"
          />
        </button>
      </div>

      <div class="flex items-center justify-between py-3 border-b border-border dark:border-border-dark">
        <div>
          <p class="text-sm font-medium text-text-primary dark:text-text-dark-primary">Collapse Sidebar</p>
          <p class="text-xs text-text-secondary dark:text-text-dark-secondary">Minimize the sidebar navigation</p>
        </div>
        <button
          @click="themeStore.toggleSidebar()"
          :class="[
            'relative w-12 h-6 rounded-full transition-colors duration-300',
            themeStore.sidebarCollapsed ? 'bg-primary' : 'bg-gray-300'
          ]"
        >
          <span
            :class="[
              'absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300',
              themeStore.sidebarCollapsed ? 'translate-x-6' : ''
            ]"
          />
        </button>
      </div>
    </div>

    <div class="card max-w-2xl">
      <h2 class="text-lg font-semibold text-text-primary dark:text-text-dark-primary mb-4">Role Simulation</h2>
      <div class="flex items-center justify-between py-3">
        <div>
          <p class="text-sm font-medium text-text-primary dark:text-text-dark-primary">Current Role: {{ authStore.currentRole }}</p>
          <p class="text-xs text-text-secondary dark:text-text-dark-secondary">Switch between Admin and Staff views</p>
        </div>
        <div class="flex gap-2">
          <button
            :class="authStore.currentRole === 'Admin' ? 'btn-primary' : 'btn-secondary'"
            @click="authStore.switchRole('Admin')"
          >Admin</button>
          <button
            :class="authStore.currentRole === 'Staff' ? 'btn-primary' : 'btn-secondary'"
            @click="authStore.switchRole('Staff')"
          >Staff</button>
        </div>
      </div>
    </div>

    <div class="card max-w-2xl">
      <h2 class="text-lg font-semibold text-text-primary dark:text-text-dark-primary mb-4">Data Management</h2>
      <div class="flex items-center justify-between py-3">
        <div>
          <p class="text-sm font-medium text-text-primary dark:text-text-dark-primary">Reset Data</p>
          <p class="text-xs text-text-secondary dark:text-text-dark-secondary">Clear all stored data and reset to defaults</p>
        </div>
        <button class="btn-danger" @click="resetData">Reset</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '../stores/themeStore.js'
import { useAuthStore } from '../stores/authStore.js'

const themeStore = useThemeStore()
const authStore = useAuthStore()

function resetData() {
  if (confirm('This will clear all stored data and reload the page. Continue?')) {
    localStorage.clear()
    window.location.reload()
  }
}
</script>
