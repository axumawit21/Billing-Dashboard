<template>
  <aside
    :class="[
      'h-screen flex flex-col border-r transition-all duration-300 z-50',
      'bg-sidebar-bg dark:bg-sidebar-dark border-border dark:border-border-dark',
      collapsed && !mobileOpen ? 'w-[72px]' : 'w-64',
      mobileOpen
        ? 'fixed inset-y-0 left-0 w-64 shadow-2xl lg:relative lg:shadow-none'
        : 'hidden lg:flex'
    ]"
  >
    <!-- Brand -->
    <div class="flex items-center gap-3 px-6 h-[72px] border-b border-border dark:border-border-dark shrink-0">
      <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-sm text-text-primary">
        ∞
      </div>
      <transition name="fade">
        <span
          v-if="!collapsed || mobileOpen"
          class="text-xl font-bold text-text-primary dark:text-text-dark-primary whitespace-nowrap"
        >
          Infinity
        </span>
      </transition>
    </div>

    <!-- Menu Label -->
    <div v-if="!collapsed || mobileOpen" class="px-6 pt-6 pb-4">
      <span class="text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary">
        Menu
      </span>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 overflow-y-auto px-5 py-4 scrollbar-thin" style="display: flex; flex-direction: column; gap: 0.75rem;">
      <router-link
        v-for="item in visibleNavItems"
        :key="item.path"
        :to="item.path"
        :class="[
          'flex items-center gap-4 px-5 py-4 rounded-xl text-sm font-medium transition-all duration-200 group',
          isActive(item.path)
            ? 'bg-primary text-text-primary shadow-sm'
            : 'text-text-secondary dark:text-text-dark-secondary hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-text-primary dark:hover:text-text-dark-primary'
        ]"
        @click="$emit('closeMobile')"
      >
        <component
          :is="item.icon"
          class="w-5 h-5 shrink-0 transition-colors"
          :class="isActive(item.path) ? 'text-text-primary' : 'text-text-secondary dark:text-text-dark-secondary group-hover:text-text-primary dark:group-hover:text-text-dark-primary'"
        />
        <transition name="fade">
          <span v-if="!collapsed || mobileOpen" class="whitespace-nowrap">{{ item.label }}</span>
        </transition>
      </router-link>
    </nav>

    <!-- Collapse Toggle (desktop only) -->
    <button
      class="hidden lg:flex items-center justify-center h-12 border-t border-border dark:border-border-dark text-text-secondary dark:text-text-dark-secondary hover:text-text-primary dark:hover:text-text-dark-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      @click="$emit('toggle')"
    >
      <svg class="w-5 h-5 transition-transform duration-300" :class="collapsed ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
      </svg>
    </button>
  </aside>
</template>

<script setup>
import { computed, h } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/authStore.js'

const props = defineProps({
  collapsed: Boolean,
  mobileOpen: Boolean
})

defineEmits(['toggle', 'closeMobile'])

const route = useRoute()
const authStore = useAuthStore()

function isActive(path) {
  return route.path === path
}

// Icon components as render functions
const IconOverview = { render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-5 h-5' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' })]) }
const IconCustomers = { render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-5 h-5' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' })]) }
const IconBill = { render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-5 h-5' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' })]) }
const IconPayment = { render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-5 h-5' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' })]) }
const IconReports = { render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-5 h-5' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' })]) }
const IconSettings = { render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-5 h-5' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' }), h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z' })]) }
const IconHelp = { render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-5 h-5' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' })]) }

const allNavItems = [
  { path: '/', label: 'Overview', icon: IconOverview },
  { path: '/customers', label: 'Customer Management', icon: IconCustomers },
  { path: '/generate-bill', label: 'Generate Bill', icon: IconBill, adminOnly: true },
  { path: '/payment-history', label: 'Payment History', icon: IconPayment },
  { path: '/reports', label: 'Reports', icon: IconReports },
  { path: '/settings', label: 'Setting', icon: IconSettings, adminOnly: true },
  { path: '/help', label: 'Help/support', icon: IconHelp }
]

const visibleNavItems = computed(() =>
  allNavItems.filter(item => !item.adminOnly || authStore.isAdmin)
)
</script>
