<template>
  <div class="space-y-8">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-text-primary dark:text-text-dark-primary">Generate Bill</h1>
        <p class="text-sm text-text-secondary dark:text-text-dark-secondary mt-1">Create and send invoices to your customers</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <!-- Left: Form -->
      <div class="lg:col-span-3">
        <div class="card" style="padding: 2rem;">
          <!-- Progress Header -->
          <div class="flex items-center gap-3 mb-8">
            <div v-for="(step, i) in steps" :key="i" class="flex items-center gap-2"
              :class="i < steps.length - 1 ? 'flex-1' : ''"
            >
              <div :class="[
                'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300',
                currentStep > i
                  ? 'bg-success text-white'
                  : currentStep === i
                    ? 'bg-primary text-text-primary shadow-md'
                    : 'bg-gray-200 dark:bg-gray-700 text-text-secondary dark:text-text-dark-secondary'
              ]">
                <svg v-if="currentStep > i" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span v-else>{{ i + 1 }}</span>
              </div>
              <span class="text-xs font-medium text-text-secondary dark:text-text-dark-secondary hidden sm:inline">{{ step }}</span>
              <div v-if="i < steps.length - 1" class="flex-1 h-0.5 mx-2 rounded-full transition-all duration-300"
                :class="currentStep > i ? 'bg-success' : 'bg-gray-200 dark:bg-gray-700'"
              />
            </div>
          </div>

          <form @submit.prevent="handleSubmit" class="space-y-5">
            <!-- Step 1: Customer Info -->
            <div v-show="currentStep === 0" class="space-y-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-semibold text-text-primary dark:text-text-dark-primary mb-2">Customer Name *</label>
                  <input v-model="form.customerName" type="text" class="input-base" :class="errors.customerName ? 'border-danger' : ''" placeholder="Enter customer name" />
                  <p v-if="errors.customerName" class="text-xs text-danger mt-1">{{ errors.customerName }}</p>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-text-primary dark:text-text-dark-primary mb-2">Email</label>
                  <input v-model="form.email" type="email" class="input-base" placeholder="customer@email.com" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-semibold text-text-primary dark:text-text-dark-primary mb-2">Description</label>
                <textarea v-model="form.description" class="input-base resize-none" rows="3" placeholder="Service or product details..." />
              </div>
              <div class="flex justify-end pt-2">
                <button type="button" class="btn-primary" @click="goToStep(1)">
                  Next: Payment Details
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>

            <!-- Step 2: Payment Details -->
            <div v-show="currentStep === 1" class="space-y-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-semibold text-text-primary dark:text-text-dark-primary mb-2">Amount ($) *</label>
                  <div class="relative">
                    <span class="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary dark:text-text-dark-secondary font-semibold">$</span>
                    <input v-model="form.amount" type="number" step="0.01" min="0" class="input-base" style="padding-left: 2rem;" :class="errors.amount ? 'border-danger' : ''" placeholder="0.00" />
                  </div>
                  <p v-if="errors.amount" class="text-xs text-danger mt-1">{{ errors.amount }}</p>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-text-primary dark:text-text-dark-primary mb-2">Date *</label>
                  <input v-model="form.date" type="date" class="input-base" :class="errors.date ? 'border-danger' : ''" />
                  <p v-if="errors.date" class="text-xs text-danger mt-1">{{ errors.date }}</p>
                </div>
              </div>
              <div>
                <label class="block text-sm font-semibold text-text-primary dark:text-text-dark-primary mb-2">Payment Method</label>
                <div class="grid grid-cols-3 gap-3">
                  <button v-for="method in ['Cash', 'Paypal', 'Bank']" :key="method" type="button"
                    @click="form.paymentMethod = method"
                    :class="[
                      'py-3 px-4 rounded-xl border-2 text-sm font-semibold transition-all duration-200 text-center',
                      form.paymentMethod === method
                        ? 'border-primary bg-primary/10 text-text-primary dark:text-text-dark-primary shadow-sm'
                        : 'border-border dark:border-border-dark text-text-secondary dark:text-text-dark-secondary hover:border-primary/50'
                    ]"
                  >
                    <span class="block text-lg mb-1">{{ method === 'Cash' ? '💵' : method === 'Paypal' ? '🅿️' : '🏦' }}</span>
                    {{ method }}
                  </button>
                </div>
              </div>
              <div>
                <label class="block text-sm font-semibold text-text-primary dark:text-text-dark-primary mb-2">Payment Status</label>
                <select v-model="form.paymentStatus" class="input-base">
                  <option value="Unpaid">Unpaid</option>
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>
              <div class="flex items-center justify-between gap-3 pt-2">
                <button type="button" class="btn-secondary" @click="goToStep(0)">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
                  Back
                </button>
                <button type="submit" class="btn-success" :disabled="submitting">
                  <svg v-if="submitting" class="w-4 h-4 animate-spin" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none" class="opacity-25" />
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {{ submitting ? 'Generating...' : '✓ Generate Bill' }}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <!-- Right: Preview -->
      <div class="lg:col-span-2">
        <div class="card sticky top-6" style="padding: 2rem;">
          <h3 class="text-sm font-semibold text-text-secondary dark:text-text-dark-secondary uppercase tracking-wider mb-4">Bill Preview</h3>
          <div class="border-2 border-dashed border-border dark:border-border-dark rounded-xl p-5 space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-xs text-text-secondary dark:text-text-dark-secondary">Invoice</span>
              <span class="text-xs font-mono text-text-secondary dark:text-text-dark-secondary">#INV-{{ String(nextId).padStart(5, '0') }}</span>
            </div>
            <div class="h-px bg-border dark:bg-border-dark" />
            <div class="space-y-3">
              <div>
                <p class="text-xs text-text-secondary dark:text-text-dark-secondary">Customer</p>
                <p class="text-sm font-semibold text-text-primary dark:text-text-dark-primary">{{ form.customerName || '—' }}</p>
              </div>
              <div>
                <p class="text-xs text-text-secondary dark:text-text-dark-secondary">Amount</p>
                <p class="text-2xl font-bold text-text-primary dark:text-text-dark-primary">${{ form.amount ? parseFloat(form.amount).toFixed(2) : '0.00' }}</p>
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <p class="text-xs text-text-secondary dark:text-text-dark-secondary">Date</p>
                  <p class="text-sm text-text-primary dark:text-text-dark-primary">{{ form.date || '—' }}</p>
                </div>
                <div>
                  <p class="text-xs text-text-secondary dark:text-text-dark-secondary">Method</p>
                  <p class="text-sm text-text-primary dark:text-text-dark-primary">{{ form.paymentMethod }}</p>
                </div>
              </div>
              <div>
                <p class="text-xs text-text-secondary dark:text-text-dark-secondary">Status</p>
                <span :class="form.paymentStatus === 'Paid' ? 'badge-paid' : form.paymentStatus === 'Unpaid' ? 'badge-unpaid' : 'badge-pending'">
                  {{ form.paymentStatus }}
                </span>
              </div>
              <div v-if="form.description">
                <p class="text-xs text-text-secondary dark:text-text-dark-secondary">Description</p>
                <p class="text-sm text-text-primary dark:text-text-dark-primary">{{ form.description }}</p>
              </div>
            </div>
          </div>

          <!-- Success Message -->
          <div v-if="successMessage" class="mt-4 p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-success/30">
            <div class="flex items-center gap-2">
              <svg class="w-5 h-5 text-success shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p class="text-sm font-medium text-success">{{ successMessage }}</p>
            </div>
          </div>

          <!-- Recent Generated -->
          <div v-if="recentBills.length > 0" class="mt-6">
            <h4 class="text-xs font-semibold text-text-secondary dark:text-text-dark-secondary uppercase tracking-wider mb-3">Recently Generated</h4>
            <div class="space-y-2">
              <div v-for="bill in recentBills" :key="bill.id" class="flex items-center justify-between py-2 px-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 text-sm">
                <span class="font-medium text-text-primary dark:text-text-dark-primary">{{ bill.customerName }}</span>
                <span class="text-text-secondary dark:text-text-dark-secondary">${{ bill.amount.toFixed(2) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import { useBillingStore } from '../stores/billingStore.js'

const billingStore = useBillingStore()
const submitting = ref(false)
const successMessage = ref('')
const currentStep = ref(0)
const recentBills = ref([])

const steps = ['Customer Info', 'Payment Details']

const form = reactive({
  customerName: '',
  email: '',
  amount: '',
  date: new Date().toISOString().split('T')[0],
  paymentMethod: 'Cash',
  paymentStatus: 'Unpaid',
  description: ''
})

const errors = reactive({
  customerName: '',
  amount: '',
  date: ''
})

const nextId = computed(() => Math.max(...billingStore.transactions.map(t => t.id), 0) + 1)

function goToStep(step) {
  if (step === 1) {
    errors.customerName = ''
    if (!form.customerName.trim()) {
      errors.customerName = 'Customer name is required'
      return
    }
  }
  currentStep.value = step
}

function resetForm() {
  form.customerName = ''
  form.email = ''
  form.amount = ''
  form.date = new Date().toISOString().split('T')[0]
  form.paymentMethod = 'Cash'
  form.paymentStatus = 'Unpaid'
  form.description = ''
  errors.customerName = ''
  errors.amount = ''
  errors.date = ''
  successMessage.value = ''
  currentStep.value = 0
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

  const newTransaction = {
    customerName: form.customerName.trim(),
    amount: parseFloat(form.amount),
    date: form.date,
    paymentMethod: form.paymentMethod,
    paymentStatus: form.paymentStatus
  }

  billingStore.addTransaction(newTransaction)
  recentBills.value.unshift({ ...newTransaction, id: nextId.value })
  if (recentBills.value.length > 5) recentBills.value.pop()

  submitting.value = false
  successMessage.value = `Bill generated for ${form.customerName.trim()} — $${parseFloat(form.amount).toFixed(2)}`
  setTimeout(() => {
    resetForm()
  }, 3000)
}
</script>
