<template>
  <div class="min-h-screen bg-slate-100 text-slate-900">
    <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="rounded-[32px] border border-slate-200 bg-white/95 p-6 shadow-xl shadow-slate-200/70 backdrop-blur-sm">
        <header class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="text-xs uppercase tracking-[0.36em] text-sky-600">Finance dashboard</p>
            <h1 class="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Personal Finance Tracker
            </h1>
          </div>
        </header>

        <div class="space-y-6">
          <TransactionForm />
          <SummaryCards />
          <BudgetProgress />
          <TransactionList />
          <NotificationLog />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import TransactionForm from './components/TransactionForm.vue'
import SummaryCards from './components/SummaryCards.vue'
import BudgetProgress from './components/BudgetProgress.vue'
import TransactionList from './components/TransactionList.vue'
import NotificationLog from './components/NotificationLog.vue'
</script>
