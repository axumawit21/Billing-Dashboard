import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        name: 'Overview',
        component: () => import('../views/OverviewPage.vue')
    },
    {
        path: '/customers',
        name: 'Customers',
        component: () => import('../views/CustomersPage.vue')
    },
    {
        path: '/generate-bill',
        name: 'GenerateBill',
        component: () => import('../views/GenerateBillPage.vue')
    },
    {
        path: '/payment-history',
        name: 'PaymentHistory',
        component: () => import('../views/PaymentHistoryPage.vue')
    },
    {
        path: '/reports',
        name: 'Reports',
        component: () => import('../views/ReportsPage.vue')
    },
    {
        path: '/settings',
        name: 'Settings',
        component: () => import('../views/SettingsPage.vue')
    },
    {
        path: '/help',
        name: 'Help',
        component: () => import('../views/HelpPage.vue')
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
