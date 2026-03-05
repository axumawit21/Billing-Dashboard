<template>
  <div class="card">
    <h3 class="text-lg font-semibold text-text-primary dark:text-text-dark-primary mb-4">
      Payment Methods
    </h3>
    <div class="flex flex-col items-center">
      <div class="relative w-48 h-48 mb-4">
        <Doughnut :data="chartData" :options="chartOptions" />
      </div>
      <!-- Legend -->
      <div class="space-y-2 w-full">
        <button
          v-for="item in billingStore.paymentMethodBreakdown"
          :key="item.method"
          class="flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-sm group"
          @click="toggleVisibility(item.method)"
        >
          <div class="flex items-center gap-2.5">
            <span
              class="w-3 h-3 rounded-sm shrink-0"
              :class="hiddenMethods.includes(item.method) ? 'opacity-30' : ''"
              :style="{ backgroundColor: methodColors[item.method] }"
            />
            <span
              class="text-text-primary dark:text-text-dark-primary font-medium"
              :class="hiddenMethods.includes(item.method) ? 'line-through opacity-50' : ''"
            >
              {{ item.method }}
            </span>
          </div>
          <span class="text-text-secondary dark:text-text-dark-secondary">
            {{ item.percentage }}%
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'vue-chartjs'
import { useBillingStore } from '../../stores/billingStore.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const billingStore = useBillingStore()
const hiddenMethods = ref([])

const methodColors = {
  Cash: '#3B82F6',
  Paypal: '#67E8F9',
  Bank: '#34D399'
}

function toggleVisibility(method) {
  const idx = hiddenMethods.value.indexOf(method)
  if (idx >= 0) {
    hiddenMethods.value.splice(idx, 1)
  } else {
    hiddenMethods.value.push(method)
  }
}

const chartData = computed(() => {
  const breakdown = billingStore.paymentMethodBreakdown
  return {
    labels: breakdown.map(b => b.method),
    datasets: [{
      data: breakdown.map(b => hiddenMethods.value.includes(b.method) ? 0 : b.amount),
      backgroundColor: breakdown.map(b => methodColors[b.method]),
      borderWidth: 3,
      borderColor: document.documentElement.classList.contains('dark') ? '#1E1E2F' : '#FFFFFF',
      hoverBorderWidth: 4,
      hoverOffset: 8
    }]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  cutout: '65%',
  animation: { animateRotate: true, duration: 600 },
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(0,0,0,0.8)',
      titleFont: { family: 'Inter', size: 13 },
      bodyFont: { family: 'Inter', size: 12 },
      padding: 10,
      cornerRadius: 8,
      callbacks: {
        label: (ctx) => ` $${ctx.parsed.toLocaleString()}`
      }
    }
  }
}
</script>
