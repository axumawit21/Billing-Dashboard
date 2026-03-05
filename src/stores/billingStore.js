import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { mockTransactions, monthlyBillingData, getPaypalTransactionTrend } from '../data/mockData.js'

export const useBillingStore = defineStore('billing', () => {
    // --- State ---
    const savedTransactions = localStorage.getItem('billing_transactions')
    const transactions = ref(savedTransactions ? JSON.parse(savedTransactions) : [...mockTransactions])
    const loading = ref(false)
    const error = ref(null)
    const searchQuery = ref('')
    const statusFilter = ref('All')
    const sortField = ref('date')
    const sortOrder = ref('desc')
    const currentPage = ref(1)
    const pageSize = ref(8)
    const yearFilter = ref('2025')

    // --- Persist transactions ---
    function persistTransactions() {
        localStorage.setItem('billing_transactions', JSON.stringify(transactions.value))
    }

    // --- Computed: filtered & sorted transactions ---
    const filteredTransactions = computed(() => {
        let result = [...transactions.value]

        if (searchQuery.value.trim()) {
            const q = searchQuery.value.toLowerCase().trim()
            result = result.filter(t =>
                t.customerName.toLowerCase().includes(q) ||
                t.description.toLowerCase().includes(q) ||
                t.amount.toString().includes(q)
            )
        }

        if (statusFilter.value !== 'All') {
            result = result.filter(t => t.paymentStatus === statusFilter.value)
        }

        result.sort((a, b) => {
            let aVal = a[sortField.value]
            let bVal = b[sortField.value]

            if (sortField.value === 'date') {
                aVal = new Date(aVal).getTime()
                bVal = new Date(bVal).getTime()
            }
            if (sortField.value === 'amount') {
                aVal = Number(aVal)
                bVal = Number(bVal)
            }
            if (typeof aVal === 'string') {
                aVal = aVal.toLowerCase()
                bVal = bVal.toLowerCase()
            }

            if (sortOrder.value === 'asc') return aVal > bVal ? 1 : -1
            return aVal < bVal ? 1 : -1
        })

        return result
    })

    const totalPages = computed(() => Math.ceil(filteredTransactions.value.length / pageSize.value) || 1)

    const paginatedTransactions = computed(() => {
        const start = (currentPage.value - 1) * pageSize.value
        return filteredTransactions.value.slice(start, start + pageSize.value)
    })

    // --- KPI Computed ---
    const currentYearTransactions = computed(() => {
        const year = parseInt(yearFilter.value)
        return transactions.value.filter(t => new Date(t.date).getFullYear() === year)
    })

    const previousYearTransactions = computed(() => {
        const year = parseInt(yearFilter.value) - 1
        return transactions.value.filter(t => new Date(t.date).getFullYear() === year)
    })

    const totalBilled = computed(() =>
        currentYearTransactions.value.reduce((sum, t) => sum + t.amount, 0)
    )

    const totalCollected = computed(() =>
        currentYearTransactions.value
            .filter(t => t.paymentStatus === 'Paid')
            .reduce((sum, t) => sum + t.amount, 0)
    )

    const outstandingAmount = computed(() =>
        currentYearTransactions.value
            .filter(t => t.paymentStatus !== 'Paid')
            .reduce((sum, t) => sum + t.amount, 0)
    )

    const transactionCount = computed(() => currentYearTransactions.value.length)

    function calcChange(currentVal, previousTransactions, filterFn) {
        const prevVal = previousTransactions.value
            .filter(filterFn || (() => true))
            .reduce((sum, t) => sum + t.amount, 0)
        if (prevVal === 0) return 0
        return parseFloat((((currentVal - prevVal) / prevVal) * 100).toFixed(2))
    }

    const billedChange = computed(() => calcChange(totalBilled.value, previousYearTransactions, () => true))
    const collectedChange = computed(() =>
        calcChange(totalCollected.value, previousYearTransactions, t => t.paymentStatus === 'Paid')
    )
    const outstandingChange = computed(() =>
        calcChange(outstandingAmount.value, previousYearTransactions, t => t.paymentStatus !== 'Paid')
    )
    const countChange = computed(() => {
        const prevCount = previousYearTransactions.value.length
        if (prevCount === 0) return 0
        return parseFloat((((transactionCount.value - prevCount) / prevCount) * 100).toFixed(2))
    })

    // --- Payment Method Breakdown ---
    const paymentMethodBreakdown = computed(() => {
        const methods = { Cash: 0, Paypal: 0, Bank: 0 }
        currentYearTransactions.value.forEach(t => {
            methods[t.paymentMethod] = (methods[t.paymentMethod] || 0) + t.amount
        })
        const total = Object.values(methods).reduce((a, b) => a + b, 0)
        return Object.entries(methods).map(([method, amount]) => ({
            method,
            amount,
            percentage: total > 0 ? parseFloat(((amount / total) * 100).toFixed(1)) : 0
        }))
    })

    // --- Chart Data ---
    const billingChartData = computed(() => {
        const year = yearFilter.value
        return monthlyBillingData[year] || monthlyBillingData['2025']
    })

    const paypalTrend = computed(() => getPaypalTransactionTrend())

    // --- Actions ---
    function setSearch(query) {
        searchQuery.value = query
        currentPage.value = 1
    }

    function setStatusFilter(status) {
        statusFilter.value = status
        currentPage.value = 1
    }

    function setSort(field) {
        if (sortField.value === field) {
            sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
        } else {
            sortField.value = field
            sortOrder.value = 'asc'
        }
    }

    function setPage(page) {
        if (page >= 1 && page <= totalPages.value) {
            currentPage.value = page
        }
    }

    function setYearFilter(year) {
        yearFilter.value = year
    }

    function addTransaction(transaction) {
        const newId = Math.max(...transactions.value.map(t => t.id), 0) + 1
        const newTransaction = {
            ...transaction,
            id: newId,
            description: `Invoice #INV-${String(newId).padStart(5, '0')}`
        }
        transactions.value.unshift(newTransaction)
        persistTransactions()
    }

    function exportCSV() {
        const data = filteredTransactions.value
        if (data.length === 0) return

        const headers = ['ID', 'Customer Name', 'Amount', 'Date', 'Payment Status', 'Payment Method', 'Description']
        const rows = data.map(t => [
            t.id,
            `"${t.customerName}"`,
            t.amount.toFixed(2),
            t.date,
            t.paymentStatus,
            t.paymentMethod,
            `"${t.description}"`
        ])

        const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
        const link = document.createElement('a')
        link.href = URL.createObjectURL(blob)
        link.download = `billing_transactions_${new Date().toISOString().split('T')[0]}.csv`
        link.click()
        URL.revokeObjectURL(link.href)
    }

    async function simulateLoading() {
        loading.value = true
        error.value = null
        await new Promise(resolve => setTimeout(resolve, 800))
        loading.value = false
    }

    function setError(msg) {
        error.value = msg
    }

    function clearError() {
        error.value = null
    }

    return {
        transactions, loading, error, searchQuery, statusFilter,
        sortField, sortOrder, currentPage, pageSize, yearFilter,
        filteredTransactions, paginatedTransactions, totalPages,
        totalBilled, totalCollected, outstandingAmount, transactionCount,
        billedChange, collectedChange, outstandingChange, countChange,
        paymentMethodBreakdown, billingChartData, paypalTrend,
        setSearch, setStatusFilter, setSort, setPage, setYearFilter,
        addTransaction, exportCSV, simulateLoading, setError, clearError,
        currentYearTransactions
    }
})
