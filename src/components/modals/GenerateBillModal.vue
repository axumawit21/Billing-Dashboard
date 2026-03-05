<template>
  <teleport to="body">
    <div
      class="fixed inset-0 z-[100] flex items-center justify-center p-4"
      @keydown.escape="$emit('close')"
    >
      <!-- Backdrop -->
      <div
        class="absolute inset-0 bg-black/50 backdrop-blur-sm"
        @click="$emit('close')"
      />

      <!-- Modal -->
      <div
        class="relative bg-card-bg dark:bg-card-dark rounded-2xl shadow-2xl w-full max-w-lg p-6 z-10 animate-in"
      >
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-bold text-text-primary dark:text-text-dark-primary">
            Generate New Bill
          </h2>
          <button
            class="p-1.5 rounded-lg text-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            @click="$emit('close')"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <!-- Customer Name -->
          <div>
            <label class="block text-sm font-medium text-text-primary dark:text-text-dark-primary mb-1.5">
              Customer Name *
            </label>
            <input
              v-model="form.customerName"
              type="text"
              class="input-base"
              :class="errors.customerName ? 'ring-2 ring-danger/40 border-danger' : ''"
              placeholder="Enter customer name"
            />
            <p v-if="errors.customerName" class="text-xs text-danger mt-1">{{ errors.customerName }}</p>
          </div>

          <!-- Amount -->
          <div>
            <label class="block text-sm font-medium text-text-primary dark:text-text-dark-primary mb-1.5">
              Amount ($) *
            </label>
            <input
              v-model="form.amount"
              type="number"
              step="0.01"
              min="0"
              class="input-base"
              :class="errors.amount ? 'ring-2 ring-danger/40 border-danger' : ''"
              placeholder="0.00"
            />
            <p v-if="errors.amount" class="text-xs text-danger mt-1">{{ errors.amount }}</p>
          </div>

          <!-- Date -->
          <div>
            <label class="block text-sm font-medium text-text-primary dark:text-text-dark-primary mb-1.5">
              Date *
            </label>
            <input
              v-model="form.date"
              type="date"
              class="input-base"
              :class="errors.date ? 'ring-2 ring-danger/40 border-danger' : ''"
            />
            <p v-if="errors.date" class="text-xs text-danger mt-1">{{ errors.date }}</p>
          </div>

          <!-- Payment Method -->
          <div>
            <label class="block text-sm font-medium text-text-primary dark:text-text-dark-primary mb-1.5">
              Payment Method
            </label>
            <select v-model="form.paymentMethod" class="input-base">
              <option value="Cash">Cash</option>
              <option value="Paypal">Paypal</option>
              <option value="Bank">Bank Transfer</option>
            </select>
          </div>

          <!-- Description -->
          <div>
            <label class="block text-sm font-medium text-text-primary dark:text-text-dark-primary mb-1.5">
              Description
            </label>
            <textarea
              v-model="form.description"
              class="input-base resize-none"
              rows="2"
              placeholder="Optional description..."
            />
          </div>

          <!-- Actions -->
          <div class="flex items-center gap-3 pt-2">
            <button type="submit" class="btn-success flex-1" :disabled="submitting">
              <svg v-if="submitting" class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" class="opacity-25" />
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              {{ submitting ? 'Generating...' : 'Generate Bill' }}
            </button>
            <button type="button" class="btn-secondary flex-1" @click="$emit('close')">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useBillingStore } from '../../stores/billingStore.js'

const emit = defineEmits(['close'])
const billingStore = useBillingStore()

const submitting = ref(false)

const form = reactive({
  customerName: '',
  amount: '',
  date: new Date().toISOString().split('T')[0],
  paymentMethod: 'Cash',
  description: ''
})

const errors = reactive({
  customerName: '',
  amount: '',
  date: ''
})

function validate() {
  let valid = true
  errors.customerName = ''
  errors.amount = ''
  errors.date = ''

  if (!form.customerName.trim()) {
    errors.customerName = 'Customer name is required'
    valid = false
  }

  const amount = parseFloat(form.amount)
  if (!form.amount || isNaN(amount) || amount <= 0) {
    errors.amount = 'Amount must be a positive number'
    valid = false
  }

  if (!form.date) {
    errors.date = 'Date is required'
    valid = false
  }

  return valid
}

async function handleSubmit() {
  if (!validate()) return

  submitting.value = true

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 600))

  billingStore.addTransaction({
    customerName: form.customerName.trim(),
    amount: parseFloat(form.amount),
    date: form.date,
    paymentMethod: form.paymentMethod,
    paymentStatus: 'Unpaid'
  })

  submitting.value = false
  emit('close')
}
</script>

<style scoped>
.animate-in {
  animation: modalIn 0.25s ease-out;
}

@keyframes modalIn {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
</style>
