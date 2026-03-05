<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-text-primary dark:text-text-dark-primary">Payment History</h1>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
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

    <div class="card">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-border dark:border-border-dark">
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary">Customer</th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary">Amount</th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary">Date</th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary">Method</th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="t in paidTransactions"
              :key="t.id"
              class="border-b border-border/50 dark:border-border-dark/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <td class="py-3 px-3 text-sm font-medium text-text-primary dark:text-text-dark-primary">{{ t.customerName }}</td>
              <td class="py-3 px-3 text-sm text-text-primary dark:text-text-dark-primary">${{ t.amount.toFixed(2) }}</td>
              <td class="py-3 px-3 text-sm text-text-secondary dark:text-text-dark-secondary">{{ t.date }}</td>
              <td class="py-3 px-3 text-sm text-text-secondary dark:text-text-dark-secondary">{{ t.paymentMethod }}</td>
              <td class="py-3 px-3">
                <span :class="t.paymentStatus === 'Paid' ? 'badge-paid' : t.paymentStatus === 'Unpaid' ? 'badge-unpaid' : 'badge-pending'">
                  {{ t.paymentStatus }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useBillingStore } from '../stores/billingStore.js'

const billingStore = useBillingStore()

const paidTransactions = computed(() =>
  billingStore.transactions.slice(0, 20)
)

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
