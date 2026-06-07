<template>
  <section class="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
    <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <label class="flex items-center gap-3 text-sm text-slate-600">
        <span>Filter</span>
        <select
          v-model="filterType"
          class="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </label>
      <button
        @click="clearAll"
        class="rounded-2xl bg-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-300"
      >
        Clear All
      </button>
    </div>

    <div class="overflow-x-auto rounded-[24px] border border-slate-200 bg-white shadow-sm">
      <table class="min-w-full divide-y divide-slate-200 text-sm">
        <thead class="bg-slate-100 text-left text-xs uppercase tracking-[0.16em] text-slate-500">
          <tr>
            <th class="px-4 py-3">Description</th>
            <th class="px-4 py-3">Amount</th>
            <th class="px-4 py-3">Type</th>
            <th class="px-4 py-3">Date</th>
            <th class="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200 bg-white text-slate-700">
          <tr v-for="t in filteredTransactions" :key="t.id">
            <td class="px-4 py-4">{{ t.description }}</td>
            <td class="px-4 py-4">${{ t.amount.toFixed(2) }}</td>
            <td class="px-4 py-4 capitalize">{{ t.type }}</td>
            <td class="px-4 py-4">{{ t.date }}</td>
            <td class="px-4 py-4">
              <button
                @click="deleteTransaction(t.id)"
                class="rounded-2xl bg-rose-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-600"
              >
                Delete
              </button>
            </td>
          </tr>
          <tr v-if="filteredTransactions.length === 0">
            <td class="px-4 py-4 text-center text-slate-500" colspan="5">No transactions yet.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup>
import { useFinanceTracker } from '../composables/useFinanceTracker'
const { filteredTransactions, filterType, deleteTransaction, clearAll } = useFinanceTracker()
</script>
