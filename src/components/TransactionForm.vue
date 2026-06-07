<template>
  <form class="grid gap-4 rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm sm:grid-cols-[1.65fr_1fr_1fr_auto]" @submit.prevent="onSubmit">
    <input
      v-model="description"
      placeholder="Description"
      class="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
    />
    <input
      v-model.number="amount"
      type="number"
      placeholder="Amount"
      class="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
    />
    <select
      v-model="type"
      class="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
    >
      <option value="income">Income</option>
      <option value="expense">Expense</option>
    </select>
    <button
      type="submit"
      class="rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
    >
      Add Transaction
    </button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { useFinanceTracker } from '../composables/useFinanceTracker'

const { addTransaction } = useFinanceTracker()

const description = ref('')
const amount = ref(null)
const type = ref('income')

function onSubmit() {
  if (!description.value || amount.value === null || amount.value === '') return
  addTransaction({ description: description.value, amount: amount.value, type: type.value })
  description.value = ''
  amount.value = null
  type.value = 'income'
}
</script>
