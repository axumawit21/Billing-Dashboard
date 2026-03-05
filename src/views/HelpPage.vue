<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-text-primary dark:text-text-dark-primary">Help & Support</h1>

    <div class="card max-w-2xl">
      <div class="space-y-6">
        <div v-for="(item, i) in faqItems" :key="i">
          <button
            class="w-full flex items-center justify-between text-left py-3 border-b border-border dark:border-border-dark"
            @click="openIndex = openIndex === i ? -1 : i"
          >
            <span class="text-sm font-medium text-text-primary dark:text-text-dark-primary">{{ item.question }}</span>
            <svg
              class="w-4 h-4 text-text-secondary transition-transform duration-200"
              :class="openIndex === i ? 'rotate-180' : ''"
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div v-if="openIndex === i" class="pt-2 pb-3 text-sm text-text-secondary dark:text-text-dark-secondary">
            {{ item.answer }}
          </div>
        </div>
      </div>
    </div>

    <div class="card max-w-2xl">
      <h2 class="text-lg font-semibold text-text-primary dark:text-text-dark-primary mb-4">Contact Support</h2>
      <p class="text-sm text-text-secondary dark:text-text-dark-secondary mb-4">
        Need help? Reach out to our support team.
      </p>
      <div class="flex gap-3">
        <button class="btn-primary">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Email Us
        </button>
        <button class="btn-secondary">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          Live Chat
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const openIndex = ref(-1)

const faqItems = [
  {
    question: 'How do I generate a new bill?',
    answer: 'Navigate to the Overview page and click "Generate Bill" button in the Recent Activities section. Fill in the customer name, amount, date, and payment method, then click Generate.'
  },
  {
    question: 'How do I export transaction data?',
    answer: 'Click the "Export" button on the Overview page or in the Recent Activities section. This will download a CSV file containing all currently filtered transactions.'
  },
  {
    question: 'What do the KPI percentage changes mean?',
    answer: 'The percentage indicators show the change compared to the previous year. Green with an up arrow indicates growth, while red with a down arrow indicates a decrease.'
  },
  {
    question: 'How do I switch between Admin and Staff views?',
    answer: 'Use the role toggle button in the top bar (the crown/user icon), or navigate to Settings to switch between Admin and Staff roles.'
  },
  {
    question: 'Can I persist my data?',
    answer: 'Yes! All transactions and preferences are automatically saved to your browsers local storage. They persist across page reloads and sessions.'
  }
]
</script>
