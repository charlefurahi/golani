<template>
  <div
    class="group relative flex rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-0.5 bg-white border border-gray-100"
    style="box-shadow: 0 1px 3px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.04)"
    @click="$emit('read-more', announcement)"
  >
    <!-- Priority accent bar on the left -->
    <div class="w-1 flex-shrink-0 rounded-l-2xl"
      :style="{ background: accentColor }"></div>

    <div class="flex-1 p-4 pl-5">
      <!-- Top row: date + badges -->
      <div class="flex items-start justify-between gap-2 mb-2">
        <div class="flex items-center gap-1.5 flex-wrap">
          <span v-if="announcement.is_pinned"
            class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700 border border-blue-200">
            📌 Pinned
          </span>
          <span v-if="announcement.priority && announcement.priority !== 'normal'"
            :class="priorityBadgeClass"
            class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold border">
            {{ priorityIcon }} {{ priorityLabel }}
          </span>
        </div>
        <span class="text-xs text-gray-400 flex-shrink-0 mt-0.5">
          {{ displayDate }}
        </span>
      </div>

      <h3 class="font-bold text-navy-800 text-sm leading-snug mb-2 group-hover:text-blue-700 transition-colors duration-200 line-clamp-2">
        {{ announcement.title }}
      </h3>

      <p v-if="announcement.content" class="text-xs text-gray-500 leading-relaxed line-clamp-2 mb-3">
        {{ announcement.content }}
      </p>

      <div class="flex items-center justify-between mt-auto pt-1">
        <span v-if="announcement.pdf_file_url"
          class="inline-flex items-center gap-1 text-xs text-blue-600 font-medium">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
          </svg>
          PDF attached
        </span>
        <span v-else class="flex-1"></span>

        <span class="text-xs font-semibold text-blue-600 group-hover:underline flex items-center gap-1 flex-shrink-0">
          Read more
          <svg class="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5"
            fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
          </svg>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  announcement: { type: Object, required: true }
})
defineEmits(['read-more'])

const displayDate = computed(() => {
  const raw = props.announcement.announcement_date
    || props.announcement.created_at
    || props.announcement.publish_date
  if (!raw) return ''
  try {
    return new Date(raw).toLocaleDateString('en-GB', {
      day: 'numeric', month: 'short', year: 'numeric'
    })
  } catch { return '' }
})

const priority = computed(() => props.announcement.priority || 'normal')

const accentColor = computed(() => ({
  urgent: '#ef4444',
  high:   '#f97316',
  normal: '#2563eb',
  low:    '#94a3b8',
}[priority.value] || '#2563eb'))

const priorityIcon = computed(() => ({
  urgent: '🚨',
  high:   '⚡',
  low:    'ℹ️',
}[priority.value] || ''))

const priorityLabel = computed(() => ({
  urgent: 'Urgent',
  high:   'High Priority',
  low:    'Info',
}[priority.value] || ''))

const priorityBadgeClass = computed(() => ({
  urgent: 'bg-red-50 text-red-700 border-red-200',
  high:   'bg-orange-50 text-orange-700 border-orange-200',
  low:    'bg-slate-50 text-slate-600 border-slate-200',
}[priority.value] || ''))
</script>
