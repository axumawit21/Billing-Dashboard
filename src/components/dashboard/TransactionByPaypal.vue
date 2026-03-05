<template>
  <div class="card">
    <h3 class="text-lg font-semibold text-text-primary dark:text-text-dark-primary mb-4">
      Transaction By Paypal
    </h3>
    <div class="relative h-40">
      <Line :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip
} from 'chart.js'
import { Line } from 'vue-chartjs'
import { useBillingStore } from '../../stores/billingStore.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip)

const billingStore = useBillingStore()

const chartData = computed(() => {
  const trend = billingStore.paypalTrend
  return {
    labels: trend.labels,
    datasets: [{
      data: trend.data,
      borderColor: '#3B82F6',
      backgroundColor: 'rgba(59, 130, 246, 0.12)',
      fill: true,
      tension: 0.4,
      borderWidth: 2,
      pointRadius: 2,
      pointHoverRadius: 5,
      pointBackgroundColor: '#3B82F6',
      pointBorderColor: '#fff',
      pointBorderWidth: 2
    }]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: 600 },
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(0,0,0,0.8)',
      bodyFont: { family: 'Inter', size: 12 },
      padding: 8,
      cornerRadius: 6,
      callbacks: {
        title: () => '',
        label: (ctx) => `$${ctx.parsed.y.toLocaleString()}`
      }
    }
  },
  scales: {
    x: {
      display: true,
      grid: { display: false },
      ticks: {
        font: { family: 'Inter', size: 10 },
        color: '#9CA3AF',
        maxRotation: 0
      }
    },
    y: {
      display: true,
      grid: { color: 'rgba(0,0,0,0.04)', drawBorder: false },
      ticks: {
        font: { family: 'Inter', size: 10 },
        color: '#9CA3AF',
        callback: (val) => {
          if (val >= 1000) return (val / 1000) + 'k'
          return val
        }
      }
    }
  }
}
</script>
