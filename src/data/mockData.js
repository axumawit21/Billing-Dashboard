const customers = [
    'Lucas Bennett', 'Sophia Carter', 'Adrian Walker', 'Emily Hayes',
    'Marcus Johnson', 'Olivia Mitchell', 'Daniel Thompson', 'Isabella Rivera',
    'Nathan Brooks', 'Ava Coleman', 'Ethan Price', 'Mia Sanchez',
    'Christopher Lee', 'Charlotte Adams', 'Sebastian Clark', 'Amelia Turner',
    'Alexander Wright', 'Harper Nelson', 'Benjamin Hall', 'Evelyn Cooper',
    'James Morgan', 'Abigail Ross', 'William Foster', 'Ella Murphy',
    'Michael Reed', 'Grace Phillips', 'David Howard', 'Lily Ward',
    'Joseph Cox', 'Chloe Barnes'
]

const paymentMethods = ['Cash', 'Paypal', 'Bank']
const statuses = ['Paid', 'Unpaid', 'Pending']

function randomDate(year, month) {
    const day = Math.floor(Math.random() * 28) + 1
    return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function generateTransactions() {
    const transactions = []
    let id = 1

    for (let year = 2024; year <= 2025; year++) {
        for (let month = 1; month <= 12; month++) {
            const count = Math.floor(Math.random() * 4) + 2
            for (let i = 0; i < count; i++) {
                const amount = parseFloat((Math.random() * 4500 + 10).toFixed(2))
                const statusWeights = Math.random()
                let status
                if (statusWeights < 0.55) status = 'Paid'
                else if (statusWeights < 0.85) status = 'Unpaid'
                else status = 'Pending'

                transactions.push({
                    id: id++,
                    customerName: customers[Math.floor(Math.random() * customers.length)],
                    amount,
                    date: randomDate(year, month),
                    paymentStatus: status,
                    paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
                    description: `Invoice #INV-${String(id).padStart(5, '0')}`
                })
            }
        }
    }

    return transactions.sort((a, b) => new Date(b.date) - new Date(a.date))
}

export const mockTransactions = generateTransactions()

export const monthlyBillingData = {
    2024: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        billing: [3200, 4100, 3800, 5200, 4800, 3900, 4500, 5100, 4200, 3700, 4900, 5500],
        payment: [2800, 3500, 3200, 4600, 4200, 3400, 4000, 4500, 3800, 3200, 4300, 4900]
    },
    2025: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        billing: [3800, 4500, 5100, 5800, 5200, 4600, 5300, 5900, 4800, 5400, 6100, 6800],
        payment: [3200, 3900, 4500, 5200, 4600, 4000, 4700, 5300, 4200, 4800, 5500, 6200]
    }
}

export const customersList = customers.map((name, i) => ({
    id: i + 1,
    name,
    email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
    totalBilled: parseFloat((Math.random() * 50000 + 1000).toFixed(2)),
    lastTransaction: randomDate(2025, Math.floor(Math.random() * 12) + 1)
}))

export function getPaypalTransactionTrend() {
    return {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        data: [1200, 1800, 2400, 2100, 3200, 2800, 3500, 4800, 5200, 6100, 7500, 8900]
    }
}
