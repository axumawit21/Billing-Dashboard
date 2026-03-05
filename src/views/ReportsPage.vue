<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-text-primary dark:text-text-dark-primary">Reports</h1>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="card card-hover">
        <div class="flex items-center gap-4 mb-4">
          <div class="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-text-primary dark:text-text-dark-primary">Revenue Report</h3>
            <p class="text-sm text-text-secondary dark:text-text-dark-secondary">Overview of monthly revenue trends</p>
          </div>
        </div>
        <button class="btn-primary w-full">View Report</button>
      </div>

      <div class="card card-hover">
        <div class="flex items-center gap-4 mb-4">
          <div class="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
            <svg class="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-text-primary dark:text-text-dark-primary">Payment Report</h3>
            <p class="text-sm text-text-secondary dark:text-text-dark-secondary">Track payment collection status</p>
          </div>
        </div>
        <button class="btn-success w-full">View Report</button>
      </div>

      <div class="card card-hover">
        <div class="flex items-center gap-4 mb-4">
          <div class="w-12 h-12 rounded-xl bg-danger/20 flex items-center justify-center">
            <svg class="w-6 h-6 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-text-primary dark:text-text-dark-primary">Outstanding Report</h3>
            <p class="text-sm text-text-secondary dark:text-text-dark-secondary">Monitor unpaid invoices</p>
          </div>
        </div>
        <button class="btn-danger w-full">View Report</button>
      </div>

      <div class="card card-hover">
        <div class="flex items-center gap-4 mb-4">
          <div class="w-12 h-12 rounded-xl bg-info/20 flex items-center justify-center">
            <svg class="w-6 h-6 text-info" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-text-primary dark:text-text-dark-primary">Customer Report</h3>
            <p class="text-sm text-text-secondary dark:text-text-dark-secondary">Customer billing analysis</p>
          </div>
        </div>
        <button class="btn-secondary w-full">View Report</button>
      </div>
    </div>
  </div>
</template>
