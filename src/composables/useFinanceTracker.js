import { ref, computed, watch } from 'vue'

const transactions = ref([])
const filterType = ref('all')
const budgetLimit = ref(1000)
const notificationLog = ref([])

// Computed Properties
const totalIncome = computed(() =>
  transactions.value
    .filter(t => t.type === 'income')
    .reduce((s, t) => s + Number(t.amount), 0)
)

const totalExpenses = computed(() =>
  transactions.value
    .filter(t => t.type === 'expense')
    .reduce((s, t) => s + Number(t.amount), 0)
)

const balance = computed(() => totalIncome.value - totalExpenses.value)

const filteredTransactions = computed(() => {
  if (filterType.value === 'all') return transactions.value
  return transactions.value.filter(t => t.type === filterType.value)
})

const isOverBudget = computed(() => totalExpenses.value > budgetLimit.value)

const expensePercentage = computed(() => {
  if (!budgetLimit.value) return 0
  return Math.min(100, (totalExpenses.value / budgetLimit.value) * 100)
})

const budgetStatus = computed(() => {
  if (isOverBudget.value) {
    return `Over budget by ${Math.abs(budgetLimit.value - totalExpenses.value).toFixed(2)}`
  }
  return `Within budget — ${Math.max(0, (budgetLimit.value - totalExpenses.value)).toFixed(2)} remaining`
})

// Methods
const addTransaction = ({ description, amount, type }) => {
  const txn = {
    id: Date.now(),
    description: description || '',
    amount: Number(amount) || 0,
    type: type || 'income',
    date: new Date().toLocaleString()
  }
  transactions.value.unshift(txn)
}

const deleteTransaction = id => {
  transactions.value = transactions.value.filter(t => t.id !== id)
}

const clearAll = () => {
  transactions.value = []
  notificationLog.value = []
}

// Watchers
watch(isOverBudget, (now, prev) => {
  if (now && !prev) {
    notificationLog.value.unshift(`Budget exceeded on ${new Date().toLocaleDateString()}`)
  }
})

export function useFinanceTracker() {
  return {
    transactions,
    filterType,
    budgetLimit,
    notificationLog,
    totalIncome,
    totalExpenses,
    balance,
    filteredTransactions,
    isOverBudget,
    expensePercentage,
    budgetStatus,
    addTransaction,
    deleteTransaction,
    clearAll
  }
}