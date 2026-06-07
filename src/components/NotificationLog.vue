<template>
  <section class="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
    <div class="flex items-center justify-between gap-3">
      <div>
        <h2 class="text-lg font-semibold text-slate-900">Notifications</h2>
        <p class="mt-1 text-sm text-slate-500">Recent budget alerts and activity updates.</p>
      </div>
      <span class="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
        {{ notificationLog.length }} alerts
      </span>
    </div>
    <ul class="mt-5 space-y-3 text-sm text-slate-700">
      <li
        v-for="(n, i) in notificationLog"
        :key="i"
        class="rounded-3xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
      >
        {{ n }}
      </li>
      <li v-if="notificationLog.length === 0" class="rounded-3xl border border-dashed border-slate-300 bg-white px-4 py-6 text-center text-slate-500">
        No notifications yet.
      </li>
    </ul>
  </section>
</template>

<script setup>
import { useFinanceTracker } from '../composables/useFinanceTracker'
const { notificationLog } = useFinanceTracker()
</script>
