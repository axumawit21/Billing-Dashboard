<template>
  <div class="card">
    <!-- Header -->
    <div class="mb-4 space-y-3">
      <h3 class="text-lg font-semibold text-text-primary dark:text-text-dark-primary">
        Recent Activities
      </h3>
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <!-- Search -->
        <div class="relative flex-1 sm:flex-initial sm:w-56">
          <svg class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary dark:text-text-dark-secondary pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            v-model="localSearch"
            type="text"
            placeholder="Search"
            class="input-base"
            style="padding-left: 2.5rem;"
          />
        </div>

        <!-- Status Filter -->
        <select
          v-model="localStatus"
          class="input-base w-auto sm:w-36"
          @change="billingStore.setStatusFilter(localStatus)"
        >
          <option value="All">All Status</option>
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
          <option value="Pending">Pending</option>
        </select>

        <!-- Spacer pushes buttons right -->
        <div class="hidden sm:block flex-1"></div>

        <!-- Generate Bill (Admin only) -->
        <button
          v-if="authStore.isAdmin"
          class="btn-success whitespace-nowrap"
          @click="showModal = true"
        >
          Generate Bill
        </button>

        <!-- View Report -->
        <button
          v-if="authStore.isAdmin"
          class="btn-danger whitespace-nowrap"
          @click="billingStore.exportCSV()"
        >
          View Report
        </button>
      </div>
    </div>

    <!-- Error State -->
    <div v-if="billingStore.error" class="text-center py-8">
      <div class="w-14 h-14 mx-auto mb-3 rounded-full bg-danger-bg flex items-center justify-center">
        <svg class="w-7 h-7 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <p class="text-danger font-medium mb-1">Something went wrong</p>
      <p class="text-sm text-text-secondary dark:text-text-dark-secondary">{{ billingStore.error }}</p>
      <button class="btn-secondary mt-3" @click="billingStore.clearError()">Try Again</button>
    </div>

    <!-- Loading State -->
    <div v-else-if="billingStore.loading" class="space-y-3">
      <div v-for="i in 5" :key="i" class="flex gap-4">
        <div class="skeleton h-4 w-1/4"></div>
        <div class="skeleton h-4 w-1/6"></div>
        <div class="skeleton h-4 w-1/5"></div>
        <div class="skeleton h-4 w-1/6"></div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="billingStore.filteredTransactions.length === 0" class="text-center py-12">
      <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
        <svg class="w-8 h-8 text-text-secondary dark:text-text-dark-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
      </div>
      <p class="text-text-primary dark:text-text-dark-primary font-semibold mb-1">No transactions found</p>
      <p class="text-sm text-text-secondary dark:text-text-dark-secondary">Try adjusting your search or filter criteria</p>
    </div>

    <!-- Table -->
    <div v-else class="overflow-x-auto -mx-5 px-5">
      <table class="w-full min-w-[500px]">
        <thead>
          <tr class="bg-table-header dark:bg-table-header-dark border-b border-border dark:border-border-dark">
            <th
              v-for="col in columns"
              :key="col.key"
              class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary"
              :class="col.sortable ? 'cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors' : ''"
              @click="billingStore.setSort(col.key)"
            >
              <div class="flex items-center gap-1.5">
                {{ col.label }}
                <span v-if="billingStore.sortField === col.key" class="text-primary">
                  {{ billingStore.sortOrder === 'asc' ? '↑' : '↓' }}
                </span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="transaction in billingStore.paginatedTransactions"
            :key="transaction.id"
            class="border-b border-border/50 dark:border-border-dark/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
          >
            <td class="py-3 px-3 text-sm font-medium text-text-primary dark:text-text-dark-primary">
              {{ transaction.customerName }}
            </td>
            <td class="py-3 px-3 text-sm text-text-primary dark:text-text-dark-primary">
              ${{ transaction.amount.toFixed(2) }}
            </td>
            <td class="py-3 px-3 text-sm text-text-secondary dark:text-text-dark-secondary">
              {{ formatDate(transaction.date) }}
            </td>
            <td class="py-3 px-3">
              <span :class="statusClass(transaction.paymentStatus)">
                {{ transaction.paymentStatus }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <div class="flex items-center justify-between mt-4 pt-3 border-t border-border dark:border-border-dark">
        <p class="text-xs text-text-secondary dark:text-text-dark-secondary">
          Showing {{ ((billingStore.currentPage - 1) * billingStore.pageSize) + 1 }}–{{ Math.min(billingStore.currentPage * billingStore.pageSize, billingStore.filteredTransactions.length) }}
          of {{ billingStore.filteredTransactions.length }}
        </p>
        <div class="flex items-center gap-1">
          <button
            class="p-1.5 rounded-lg text-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 transition-colors"
            :disabled="billingStore.currentPage <= 1"
            @click="billingStore.setPage(billingStore.currentPage - 1)"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button
            v-for="page in visiblePages"
            :key="page"
            :class="[
              'w-8 h-8 rounded-lg text-xs font-medium transition-all duration-200',
              page === billingStore.currentPage
                ? 'bg-primary text-text-primary shadow-sm'
                : 'text-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800'
            ]"
            @click="billingStore.setPage(page)"
          >
            {{ page }}
          </button>
          <button
            class="p-1.5 rounded-lg text-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 transition-colors"
            :disabled="billingStore.currentPage >= billingStore.totalPages"
            @click="billingStore.setPage(billingStore.currentPage + 1)"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Generate Bill Modal -->
    <GenerateBillModal v-if="showModal" @close="showModal = false" />
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useBillingStore } from '../../stores/billingStore.js'
import { useAuthStore } from '../../stores/authStore.js'
import { useDebounce } from '../../composables/useDebounce.js'
import GenerateBillModal from '../modals/GenerateBillModal.vue'

const billingStore = useBillingStore()
const authStore = useAuthStore()
const showModal = ref(false)

const localSearch = ref(billingStore.searchQuery)
const localStatus = ref(billingStore.statusFilter)
const debouncedSearch = useDebounce(localSearch, 300)

watch(debouncedSearch, (val) => {
  billingStore.setSearch(val)
})

const columns = [
  { key: 'customerName', label: 'Customer Name' },
  { key: 'amount', label: 'Amount' },
  { key: 'date', label: 'Date' },
  { key: 'paymentStatus', label: 'Payment Status' }
]

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

function statusClass(status) {
  const base = 'badge'
  if (status === 'Paid') return 'badge-paid'
  if (status === 'Unpaid') return 'badge-unpaid'
  return 'badge-pending'
}

const visiblePages = computed(() => {
  const total = billingStore.totalPages
  const current = billingStore.currentPage
  const pages = []
  const start = Math.max(1, current - 2)
  const end = Math.min(total, start + 4)
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
})
</script>
