<template>
  <section class="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p class="text-sm font-medium text-slate-600">Budget usage</p>
        <p class="mt-1 text-lg font-semibold text-slate-900">{{ expensePercentage.toFixed(0) }}% used</p>
      </div>
      <div class="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
        {{ isOverBudget ? 'Over budget' : 'Within budget' }}
      </div>
    </div>

    <div class="mt-6 h-4 overflow-hidden rounded-full bg-slate-200">
      <div
        :style="{ width: `${Math.min(expensePercentage.toFixed(0), 100)}%` }"
        :class="[
          'h-full rounded-full transition-all duration-300',
          isOverBudget ? 'bg-rose-500' : 'bg-emerald-500'
        ]"
      ></div>
    </div>
  </section>
</template>

<script setup>
import { useFinanceTracker } from '../composables/useFinanceTracker'
const { expensePercentage, isOverBudget } = useFinanceTracker()
</script>
