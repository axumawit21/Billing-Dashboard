<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold text-text-primary dark:text-text-dark-primary">Customer Management</h1>
      <button class="btn-primary" @click="showAddModal = true">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Add Customer
      </button>
    </div>

    <!-- Search -->
    <div class="card">
      <div class="relative mb-4">
        <svg class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary dark:text-text-dark-secondary pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input v-model="search" type="text" placeholder="Search customers..." class="input-base" style="padding-left: 2.5rem;" />
      </div>

      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-border dark:border-border-dark">
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary">Name</th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary">Email</th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary">Total Billed</th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary">Last Transaction</th>
              <th class="text-left py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary dark:text-text-dark-secondary">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="customer in filteredCustomers"
              :key="customer.id"
              class="border-b border-border/50 dark:border-border-dark/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <td class="py-3 px-3 text-sm font-medium text-text-primary dark:text-text-dark-primary">
                <div class="flex items-center gap-2.5">
                  <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-yellow-600 flex items-center justify-center text-xs font-bold text-text-primary">
                    {{ customer.name.charAt(0) }}
                  </div>
                  {{ customer.name }}
                </div>
              </td>
              <td class="py-3 px-3 text-sm text-text-secondary dark:text-text-dark-secondary">{{ customer.email }}</td>
              <td class="py-3 px-3 text-sm text-text-primary dark:text-text-dark-primary font-medium">${{ customer.totalBilled.toLocaleString() }}</td>
              <td class="py-3 px-3 text-sm text-text-secondary dark:text-text-dark-secondary">{{ customer.lastTransaction }}</td>
              <td class="py-3 px-3">
                <button
                  class="text-xs text-danger hover:text-red-700 transition-colors font-medium"
                  @click="removeCustomer(customer.id)"
                >
                  Remove
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="filteredCustomers.length === 0" class="text-center py-8 text-text-secondary dark:text-text-dark-secondary text-sm">
          No customers found matching your search.
        </div>
      </div>
    </div>

    <!-- Add Customer Modal -->
    <teleport to="body">
      <div v-if="showAddModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="showAddModal = false" />
        <div class="relative bg-card-bg dark:bg-card-dark rounded-2xl shadow-2xl w-full max-w-md p-6 z-10 animate-modal">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-bold text-text-primary dark:text-text-dark-primary">Add New Customer</h2>
            <button class="p-1.5 rounded-lg text-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" @click="showAddModal = false">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form @submit.prevent="handleAddCustomer" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-text-primary dark:text-text-dark-primary mb-1.5">Full Name *</label>
              <input v-model="newCustomer.name" type="text" class="input-base" :class="addErrors.name ? 'border-red-500' : ''" placeholder="e.g. John Smith" />
              <p v-if="addErrors.name" class="text-xs text-danger mt-1">{{ addErrors.name }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-text-primary dark:text-text-dark-primary mb-1.5">Email *</label>
              <input v-model="newCustomer.email" type="email" class="input-base" :class="addErrors.email ? 'border-red-500' : ''" placeholder="e.g. john@example.com" />
              <p v-if="addErrors.email" class="text-xs text-danger mt-1">{{ addErrors.email }}</p>
            </div>
            <div class="flex items-center gap-3 pt-2">
              <button type="submit" class="btn-success flex-1">Add Customer</button>
              <button type="button" class="btn-secondary flex-1" @click="showAddModal = false">Cancel</button>
            </div>
            <div v-if="addSuccess" class="p-3 rounded-lg bg-green-50 dark:bg-green-900/20 text-success text-sm font-medium">
              ✓ {{ addSuccess }}
            </div>
          </form>
        </div>
      </div>
    </teleport>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { customersList } from '../data/mockData.js'

const search = ref('')
const showAddModal = ref(false)
const addSuccess = ref('')
const customers = ref([...customersList])

const newCustomer = reactive({ name: '', email: '' })
const addErrors = reactive({ name: '', email: '' })

const filteredCustomers = computed(() => {
  if (!search.value.trim()) return customers.value
  const q = search.value.toLowerCase()
  return customers.value.filter(c => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q))
})

function handleAddCustomer() {
  addErrors.name = ''
  addErrors.email = ''
  addSuccess.value = ''
  let valid = true

  if (!newCustomer.name.trim()) {
    addErrors.name = 'Name is required'
    valid = false
  }
  if (!newCustomer.email.trim()) {
    addErrors.email = 'Email is required'
    valid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newCustomer.email)) {
    addErrors.email = 'Please enter a valid email'
    valid = false
  }
  if (!valid) return

  const newId = Math.max(...customers.value.map(c => c.id), 0) + 1
  customers.value.unshift({
    id: newId,
    name: newCustomer.name.trim(),
    email: newCustomer.email.trim(),
    totalBilled: 0,
    lastTransaction: new Date().toISOString().split('T')[0]
  })
  addSuccess.value = `${newCustomer.name.trim()} added successfully!`
  newCustomer.name = ''
  newCustomer.email = ''
  setTimeout(() => { addSuccess.value = '' }, 2000)
}

function removeCustomer(id) {
  customers.value = customers.value.filter(c => c.id !== id)
}
</script>

<style scoped>
.animate-modal {
  animation: modalIn 0.25s ease-out;
}
@keyframes modalIn {
  from { opacity: 0; transform: scale(0.95) translateY(10px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
</style>
