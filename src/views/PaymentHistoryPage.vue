<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-text-primary dark:text-text-dark-primary">Payment History</h1>

    <!-- Summary Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <div class="card text-center">
        <p class="text-sm text-text-secondary dark:text-text-dark-secondary mb-1">Total Paid</p>
        <p class="text-2xl font-bold text-success">${{ totalPaid.toLocaleString() }}</p>
      </div>
      <div class="card text-center">
        <p class="text-sm text-text-secondary dark:text-text-dark-secondary mb-1">Total Unpaid</p>
        <p class="text-2xl font-bold text-danger">${{ totalUnpaid.toLocaleString() }}</p>
      </div>
      <div class="card text-center">
        <p class="text-sm text-text-secondary dark:text-text-dark-secondary mb-1">Total Pending</p>
        <p class="text-2xl font-bold text-warning">${{ totalPending.toLocaleString() }}</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="card">
      <div class="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 mb-5">
        <h3 class="text-sm font-semibold text-text-primary dark:text-text-dark-primary uppercase tracking-wider shrink-0">Filters</h3>

        <!-- Date Range -->
        <div class="flex items-center gap-2 flex-1">
          <div class="flex-1">
            <label class="block text-xs text-text-secondary dark:text-text-dark-secondary mb-1">From</label>
            <input v-model="filters.dateFrom" type="date" class="input-base text-sm" />
          </div>
          <div class="flex-1">
            <label class="block text-xs text-text-secondary dark:text-text-dark-secondary mb-1">To</label>
            <input v-model="filters.dateTo" type="date" class="input-base text-sm" />
          </div>
        </div>

        <!-- Method Filter -->
        <div class="flex-1 lg:max-w-[180px]">
          <label class="block text-xs text-text-secondary dark:text-text-dark-secondary mb-1">Method</label>
          <select v-model="filters.method" class="input-base text-sm">
            <option value="All">All Methods</option>
            <option value="Cash">Cash</option>
            <option value="Paypal">Paypal</option>
            <option value="Bank">Bank</option>
          </select>
        </div>

        <!-- Status Filter -->
        <div class="flex-1 lg:max-w-[180px]">
          <label class="block text-xs text-text-secondary dark:text-text-dark-secondary mb-1">Status</label>
          <select v-model="filters.status" class="input-base text-sm">
            <option value="All">All Status</option>
            <option value="Paid">Paid</option>
            <option value="Unpaid">Unpaid</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        <!-- Clear Filters -->
        <div class="shrink-0 self-end">
          <button class="btn-secondary text-sm" @click="clearFilters" style="margin-top: 1.125rem;">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
            Clear
          </button>
        </div>
      </div>

      <!-- Active Filters Chips -->
      <div v-if="hasActiveFilters" class="flex flex-wrap gap-2 mb-4">
        <span v-if="filters.dateFrom" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/15 text-xs font-medium text-text-primary dark:text-text-dark-primary">
          From: {{ filters.dateFrom }}
          <button @click="filters.dateFrom = ''" class="hover:text-danger transition">×</button>
        </span>
        <span v-if="filters.dateTo" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/15 text-xs font-medium text-text-primary dark:text-text-dark-primary">
          To: {{ filters.dateTo }}
          <button @click="filters.dateTo = ''" class="hover:text-danger transition">×</button>
        </span>
        <span v-if="filters.method !== 'All'" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-info/15 text-xs font-medium text-info">
          {{ filters.method }}
          <button @click="filters.method = 'All'" class="hover:text-danger transition">×</button>
        </span>
        <span v-if="filters.status !== 'All'" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium"
          :class="filters.status === 'Paid' ? 'bg-success/15 text-success' : filters.status === 'Unpaid' ? 'bg-danger/15 text-danger' : 'bg-warning/15 text-warning'"
        >
          {{ filters.status }}
          <button @click="filters.status = 'All'" class="hover:text-danger transition">×</button>
        </span>
      </div>

      <!-- Results Count -->
      <div class="flex items-center justify-between mb-3">
        <p class="text-xs text-text-secondary dark:text-text-dark-secondary">
          Showing {{ paginatedTransactions.length }} of {{ filteredTransactions.length }} transactions
        </p>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-border dark:border-border-dark">
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary cursor-pointer hover:text-text-primary transition-colors" @click="toggleSort('customerName')">
                Customer {{ sortField === 'customerName' ? (sortOrder === 'asc' ? '↑' : '↓') : '' }}
              </th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary cursor-pointer hover:text-text-primary transition-colors" @click="toggleSort('amount')">
                Amount {{ sortField === 'amount' ? (sortOrder === 'asc' ? '↑' : '↓') : '' }}
              </th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary cursor-pointer hover:text-text-primary transition-colors" @click="toggleSort('date')">
                Date {{ sortField === 'date' ? (sortOrder === 'asc' ? '↑' : '↓') : '' }}
              </th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary">Method</th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="t in paginatedTransactions"
              :key="t.id"
              class="border-b border-border/50 dark:border-border-dark/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <td class="py-3 px-3 text-sm font-medium text-text-primary dark:text-text-dark-primary">{{ t.customerName }}</td>
              <td class="py-3 px-3 text-sm text-text-primary dark:text-text-dark-primary">${{ t.amount.toFixed(2) }}</td>
              <td class="py-3 px-3 text-sm text-text-secondary dark:text-text-dark-secondary">{{ formatDate(t.date) }}</td>
              <td class="py-3 px-3 text-sm text-text-secondary dark:text-text-dark-secondary">
                <span class="inline-flex items-center gap-1">
                  {{ t.paymentMethod === 'Cash' ? '💵' : t.paymentMethod === 'Paypal' ? '🅿️' : '🏦' }}
                  {{ t.paymentMethod }}
                </span>
              </td>
              <td class="py-3 px-3">
                <span :class="t.paymentStatus === 'Paid' ? 'badge-paid' : t.paymentStatus === 'Unpaid' ? 'badge-unpaid' : 'badge-pending'">
                  {{ t.paymentStatus }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="filteredTransactions.length === 0" class="text-center py-12">
          <svg class="w-12 h-12 mx-auto mb-3 text-text-secondary dark:text-text-dark-secondary opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-sm text-text-secondary dark:text-text-dark-secondary font-medium">No transactions match your filters</p>
          <button class="text-sm text-primary font-medium mt-2 hover:underline" @click="clearFilters">Clear all filters</button>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="flex items-center justify-between mt-4 pt-3 border-t border-border dark:border-border-dark">
        <p class="text-xs text-text-secondary dark:text-text-dark-secondary">
          Page {{ currentPage }} of {{ totalPages }}
        </p>
        <div class="flex items-center gap-1">
          <button
            class="p-1.5 rounded-lg text-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 transition-colors"
            :disabled="currentPage <= 1"
            @click="currentPage--"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button
            v-for="page in visiblePages"
            :key="page"
            :class="[
              'w-8 h-8 rounded-lg text-xs font-medium transition-all duration-200',
              page === currentPage
                ? 'bg-primary text-text-primary shadow-sm'
                : 'text-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800'
            ]"
            @click="currentPage = page"
          >
            {{ page }}
          </button>
          <button
            class="p-1.5 rounded-lg text-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 transition-colors"
            :disabled="currentPage >= totalPages"
            @click="currentPage++"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { useBillingStore } from '../stores/billingStore.js'

const billingStore = useBillingStore()
const currentPage = ref(1)
const pageSize = 15
const sortField = ref('date')
const sortOrder = ref('desc')

const filters = reactive({
  dateFrom: '',
  dateTo: '',
  method: 'All',
  status: 'All'
})

const hasActiveFilters = computed(() =>
  filters.dateFrom || filters.dateTo || filters.method !== 'All' || filters.status !== 'All'
)

function clearFilters() {
  filters.dateFrom = ''
  filters.dateTo = ''
  filters.method = 'All'
  filters.status = 'All'
}

// Reset page when filters change
watch(filters, () => { currentPage.value = 1 })

const filteredTransactions = computed(() => {
  let result = [...billingStore.transactions]

  if (filters.status !== 'All') {
    result = result.filter(t => t.paymentStatus === filters.status)
  }
  if (filters.method !== 'All') {
    result = result.filter(t => t.paymentMethod === filters.method)
  }
  if (filters.dateFrom) {
    result = result.filter(t => t.date >= filters.dateFrom)
  }
  if (filters.dateTo) {
    result = result.filter(t => t.date <= filters.dateTo)
  }

  // Sort
  result.sort((a, b) => {
    let aVal = a[sortField.value]
    let bVal = b[sortField.value]
    if (sortField.value === 'date') {
      aVal = new Date(aVal).getTime()
      bVal = new Date(bVal).getTime()
    }
    if (sortField.value === 'amount') {
      aVal = Number(aVal)
      bVal = Number(bVal)
    }
    if (typeof aVal === 'string') {
      aVal = aVal.toLowerCase()
      bVal = bVal.toLowerCase()
    }
    if (sortOrder.value === 'asc') return aVal > bVal ? 1 : -1
    return aVal < bVal ? 1 : -1
  })

  return result
})

const totalPages = computed(() => Math.ceil(filteredTransactions.value.length / pageSize) || 1)

const paginatedTransactions = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredTransactions.value.slice(start, start + pageSize)
})

const visiblePages = computed(() => {
  const pages = []
  const start = Math.max(1, currentPage.value - 2)
  const end = Math.min(totalPages.value, start + 4)
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
})

function toggleSort(field) {
  if (sortField.value === field) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortField.value = field
    sortOrder.value = 'asc'
  }
}

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

const totalPaid = computed(() =>
  billingStore.transactions.filter(t => t.paymentStatus === 'Paid').reduce((s, t) => s + t.amount, 0)
)
const totalUnpaid = computed(() =>
  billingStore.transactions.filter(t => t.paymentStatus === 'Unpaid').reduce((s, t) => s + t.amount, 0)
)
const totalPending = computed(() =>
  billingStore.transactions.filter(t => t.paymentStatus === 'Pending').reduce((s, t) => s + t.amount, 0)
)
</script>
