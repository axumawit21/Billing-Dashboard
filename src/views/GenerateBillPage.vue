<template>
  <div class="max-w-2xl mx-auto space-y-6">
    <h1 class="text-2xl font-bold text-text-primary dark:text-text-dark-primary">Generate Bill</h1>

    <div class="card">
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-text-primary dark:text-text-dark-primary mb-1.5">
            Customer Name *
          </label>
          <input
            v-model="form.customerName"
            type="text"
            class="input-base"
            :class="errors.customerName ? 'border-red-500' : ''"
            placeholder="Enter customer name"
          />
          <p v-if="errors.customerName" class="text-xs text-danger mt-1">{{ errors.customerName }}</p>
        </div>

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
            :class="errors.amount ? 'border-red-500' : ''"
            placeholder="0.00"
          />
          <p v-if="errors.amount" class="text-xs text-danger mt-1">{{ errors.amount }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-text-primary dark:text-text-dark-primary mb-1.5">
            Date *
          </label>
          <input
            v-model="form.date"
            type="date"
            class="input-base"
            :class="errors.date ? 'border-red-500' : ''"
          />
          <p v-if="errors.date" class="text-xs text-danger mt-1">{{ errors.date }}</p>
        </div>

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

        <div>
          <label class="block text-sm font-medium text-text-primary dark:text-text-dark-primary mb-1.5">
            Description
          </label>
          <textarea
            v-model="form.description"
            class="input-base resize-none"
            rows="3"
            placeholder="Optional description..."
          />
        </div>

        <div class="flex items-center gap-3 pt-2">
          <button type="submit" class="btn-success flex-1" :disabled="submitting">
            {{ submitting ? 'Generating...' : 'Generate Bill' }}
          </button>
          <button type="button" class="btn-secondary flex-1" @click="resetForm">
            Reset
          </button>
        </div>

        <div v-if="successMessage" class="p-3 rounded-lg bg-green-50 dark:bg-green-900/20 text-success text-sm font-medium">
          ✓ {{ successMessage }}
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useBillingStore } from '../stores/billingStore.js'

const billingStore = useBillingStore()
const submitting = ref(false)
const successMessage = ref('')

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

function resetForm() {
  form.customerName = ''
  form.amount = ''
  form.date = new Date().toISOString().split('T')[0]
  form.paymentMethod = 'Cash'
  form.description = ''
  errors.customerName = ''
  errors.amount = ''
  errors.date = ''
  successMessage.value = ''
}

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
  await new Promise(resolve => setTimeout(resolve, 600))

  billingStore.addTransaction({
    customerName: form.customerName.trim(),
    amount: parseFloat(form.amount),
    date: form.date,
    paymentMethod: form.paymentMethod,
    paymentStatus: 'Unpaid'
  })

  submitting.value = false
  successMessage.value = `Bill generated for ${form.customerName.trim()} — $${parseFloat(form.amount).toFixed(2)}`
  form.customerName = ''
  form.amount = ''
  form.description = ''
}
</script>
