<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold text-text-primary dark:text-text-dark-primary">Customer Management</h1>
      <button class="btn-primary">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Add Customer
      </button>
    </div>

    <!-- Search -->
    <div class="card">
      <div class="relative mb-4">
        <svg class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input v-model="search" type="text" placeholder="Search customers..." class="input-base pl-9" />
      </div>

      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-border dark:border-border-dark">
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary">Name</th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary">Email</th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary">Total Billed</th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary">Last Transaction</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="customer in filteredCustomers"
              :key="customer.id"
              class="border-b border-border/50 dark:border-border-dark/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <td class="py-3 px-3 text-sm font-medium text-text-primary dark:text-text-dark-primary">
                <div class="flex items-center gap-2.5">
                  <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-yellow-600 flex items-center justify-center text-xs font-bold text-text-primary">
                    {{ customer.name.charAt(0) }}
                  </div>
                  {{ customer.name }}
                </div>
              </td>
              <td class="py-3 px-3 text-sm text-text-secondary dark:text-text-dark-secondary">{{ customer.email }}</td>
              <td class="py-3 px-3 text-sm text-text-primary dark:text-text-dark-primary font-medium">${{ customer.totalBilled.toLocaleString() }}</td>
              <td class="py-3 px-3 text-sm text-text-secondary dark:text-text-dark-secondary">{{ customer.lastTransaction }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { customersList } from '../data/mockData.js'

const search = ref('')
const filteredCustomers = computed(() => {
  if (!search.value.trim()) return customersList
  const q = search.value.toLowerCase()
  return customersList.filter(c => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q))
})
</script>
