<template>
  <div class="space-y-4">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <h1 class="text-2xl font-bold text-text-primary dark:text-text-dark-primary">
        Billing Overview
      </h1>
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2">
          <span class="text-sm text-text-secondary dark:text-text-dark-secondary">Show:</span>
          <select
            v-model="selectedYear"
            class="input-base w-auto pr-8 text-sm"
            @change="billingStore.setYearFilter(selectedYear)"
          >
            <option value="2025">This Year</option>
            <option value="2024">Last Year</option>
          </select>
        </div>
        <button
          v-if="authStore.isAdmin"
          class="btn-danger"
          @click="billingStore.exportCSV()"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export
        </button>
      </div>
    </div>

    <!-- KPI Cards -->
    <KpiCards />

    <!-- Charts Row -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div class="lg:col-span-2">
        <BillingPaymentChart />
      </div>
      <div>
        <PaymentMethodsChart />
      </div>
    </div>

    <!-- Bottom Row -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div class="lg:col-span-2">
        <TransactionsTable />
      </div>
      <div>
        <TransactionByPaypal />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useBillingStore } from '../stores/billingStore.js'
import { useAuthStore } from '../stores/authStore.js'
import KpiCards from '../components/dashboard/KpiCards.vue'
import BillingPaymentChart from '../components/dashboard/BillingPaymentChart.vue'
import PaymentMethodsChart from '../components/dashboard/PaymentMethodsChart.vue'
import TransactionsTable from '../components/dashboard/TransactionsTable.vue'
import TransactionByPaypal from '../components/dashboard/TransactionByPaypal.vue'

const billingStore = useBillingStore()
const authStore = useAuthStore()
const selectedYear = ref(billingStore.yearFilter)

onMounted(() => {
  billingStore.simulateLoading()
})
</script>
