<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
    <div
      v-for="(kpi, index) in kpis"
      :key="kpi.title"
      :class="[
        'card card-hover relative overflow-hidden group',
        kpi.bgClass
      ]"
    >
      <!-- Content -->
      <div class="relative z-10">
        <p class="text-xs font-medium text-text-secondary dark:text-text-dark-secondary mb-2">
          {{ kpi.title }}
        </p>
        <div class="flex items-end gap-2 mb-1">
          <span class="text-2xl lg:text-3xl font-bold text-text-primary dark:text-text-dark-primary tracking-tight">
            {{ kpi.prefix }}{{ formatNumber(kpi.value) }}
          </span>
          <span
            :class="[
              'text-xs font-semibold flex items-center gap-0.5 mb-1',
              kpi.change >= 0 ? 'text-success' : 'text-danger'
            ]"
          >
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="3"
                :d="kpi.change >= 0 ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'"
              />
            </svg>
            {{ Math.abs(kpi.change) }}%
          </span>
        </div>
        <p class="text-xs text-text-secondary dark:text-text-dark-secondary">compared to last month</p>
      </div>

      <!-- Icon -->
      <div
        :class="[
          'absolute top-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center',
          kpi.iconBg
        ]"
      >
        <component :is="kpi.icon" class="w-5 h-5" :class="kpi.iconColor" />
      </div>

      <!-- Tooltip -->
      <div class="absolute inset-x-0 bottom-0 bg-gray-900/90 dark:bg-gray-100/90 text-white dark:text-gray-900 text-xs p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-b-xl">
        {{ kpi.tooltip }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, h } from 'vue'
import { useBillingStore } from '../../stores/billingStore.js'

const billingStore = useBillingStore()

function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
  if (Number.isInteger(num)) return num.toLocaleString()
  if (num >= 1000) return Math.round(num).toLocaleString()
  return num.toFixed(2)
}

const IconBilled = { render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z' })]) }
const IconCollected = { render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z' })]) }
const IconOutstanding = { render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z' })]) }
const IconCount = { render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' })]) }

const kpis = computed(() => [
  {
    title: 'Total Amount Billed',
    value: billingStore.totalBilled,
    prefix: '',
    change: billingStore.billedChange,
    bgClass: 'bg-kpi-1 dark:bg-kpi-1-dark',
    icon: IconBilled,
    iconBg: 'bg-primary/20',
    iconColor: 'text-primary',
    tooltip: 'Sum of all transaction amounts for the selected year'
  },
  {
    title: 'Total Payment Collected',
    value: billingStore.totalCollected,
    prefix: '$',
    change: billingStore.collectedChange,
    bgClass: 'bg-kpi-2 dark:bg-kpi-2-dark',
    icon: IconCollected,
    iconBg: 'bg-success/20',
    iconColor: 'text-success',
    tooltip: 'Sum of all paid transactions for the selected year'
  },
  {
    title: 'Outstanding Amount',
    value: billingStore.outstandingAmount,
    prefix: '',
    change: billingStore.outstandingChange,
    bgClass: 'bg-kpi-3 dark:bg-kpi-3-dark',
    icon: IconOutstanding,
    iconBg: 'bg-warning/20',
    iconColor: 'text-warning',
    tooltip: 'Total amount from unpaid and pending transactions'
  },
  {
    title: 'Number of Transactions',
    value: billingStore.transactionCount,
    prefix: '',
    change: billingStore.countChange,
    bgClass: 'bg-kpi-4 dark:bg-kpi-4-dark',
    icon: IconCount,
    iconBg: 'bg-info/20',
    iconColor: 'text-info',
    tooltip: 'Total count of all transactions for the selected year'
  }
])
</script>
