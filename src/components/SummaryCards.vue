<template>
  <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
    <div class="rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-sm">
      <p class="text-sm text-slate-500">Total Income</p>
      <p class="mt-3 text-2xl font-semibold text-slate-900">${{ totalIncome.toFixed(2) }}</p>
    </div>

    <div class="rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-sm">
      <p class="text-sm text-slate-500">Total Expenses</p>
      <p class="mt-3 text-2xl font-semibold text-slate-900">${{ totalExpenses.toFixed(2) }}</p>
    </div>

    <div class="rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-sm">
      <p class="text-sm text-slate-500">Balance</p>
      <p class="mt-3 text-2xl font-semibold text-slate-900">${{ balance.toFixed(2) }}</p>
    </div>

    <div class="rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-sm">
      <p class="text-sm text-slate-500">Budget Status</p>
      <p class="mt-3 text-2xl font-semibold text-slate-900">{{ budgetStatus }}</p>
    </div>

    <div class="rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-sm">
      <p class="text-sm text-slate-500">Budget Limit</p>
      <input
        type="number"
        v-model.number="budgetLimitLocal"
        @change="updateBudget"
        class="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useFinanceTracker } from '../composables/useFinanceTracker'

const { totalIncome, totalExpenses, balance, budgetStatus, budgetLimit } = useFinanceTracker()

const budgetLimitLocal = ref(budgetLimit.value)

function updateBudget() {
  budgetLimit.value = Number(budgetLimitLocal.value) || 0
}

watch(budgetLimit, v => (budgetLimitLocal.value = v))
</script>
