<template>
  <div class="card">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-text-primary dark:text-text-dark-primary">
        Billing Vs Payment
      </h3>
    </div>
    <div class="relative h-64 md:h-72">
      <Line v-if="!loading" :data="chartData" :options="chartOptions" />
      <div v-else class="skeleton w-full h-full rounded-lg"></div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { Line } from 'vue-chartjs'
import { useBillingStore } from '../../stores/billingStore.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

const billingStore = useBillingStore()
const loading = ref(false)

const chartData = computed(() => {
  const data = billingStore.billingChartData
  return {
    labels: data.labels,
    datasets: [
      {
        label: 'Billing',
        data: data.billing,
        borderColor: '#F5C518',
        backgroundColor: 'rgba(245, 197, 24, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 2.5,
        pointRadius: 3,
        pointHoverRadius: 6,
        pointBackgroundColor: '#F5C518',
        pointBorderColor: '#fff',
        pointBorderWidth: 2
      },
      {
        label: 'Payment',
        data: data.payment,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.08)',
        fill: true,
        tension: 0.4,
        borderWidth: 2.5,
        pointRadius: 3,
        pointHoverRadius: 6,
        pointBackgroundColor: '#3B82F6',
        pointBorderColor: '#fff',
        pointBorderWidth: 2
      }
    ]
  }
})

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  animation: {
    duration: 800,
    easing: 'easeInOutQuart'
  },
  interaction: {
    mode: 'index',
    intersect: false
  },
  plugins: {
    legend: {
      display: true,
      position: 'bottom',
      labels: {
        usePointStyle: true,
        padding: 20,
        font: { family: 'Inter', size: 12 },
        color: document.documentElement.classList.contains('dark') ? '#E8E8F0' : '#6B7280'
      }
    },
    tooltip: {
      backgroundColor: 'rgba(0,0,0,0.8)',
      titleFont: { family: 'Inter', size: 13 },
      bodyFont: { family: 'Inter', size: 12 },
      padding: 12,
      cornerRadius: 8,
      displayColors: true,
      callbacks: {
        label: (ctx) => ` ${ctx.dataset.label}: $${ctx.parsed.y.toLocaleString()}`
      }
    }
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: {
        font: { family: 'Inter', size: 11 },
        color: document.documentElement.classList.contains('dark') ? '#9CA3AF' : '#6B7280'
      }
    },
    y: {
      grid: {
        color: document.documentElement.classList.contains('dark') ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
        drawBorder: false
      },
      ticks: {
        font: { family: 'Inter', size: 11 },
        color: document.documentElement.classList.contains('dark') ? '#9CA3AF' : '#6B7280',
        callback: (val) => val >= 1000 ? (val / 1000) + 'k' : val
      }
    }
  }
}))
</script>
