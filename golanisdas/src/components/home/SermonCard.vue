<template>
  <div class="group bg-white dark:bg-navy-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-navy-700 flex flex-col">
    <!-- Thumb -->
    <div class="relative h-44 bg-gradient-to-br from-navy-700 to-primary-900 overflow-hidden flex-shrink-0">
      <!-- Use thumbnail_url (absolute from backend) first, then thumbnail relative path -->
      <img
        v-if="thumbSrc"
        :src="thumbSrc"
        :alt="sermon.title"
        class="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity group-hover:scale-105 transition-transform duration-500"
        @error="thumbError = true"
      />
      <div class="absolute inset-0 flex items-center justify-center text-6xl opacity-10 select-none">🎙️</div>

      <!-- Featured badge -->
      <div v-if="sermon.featured || sermon.is_featured" class="absolute top-2.5 left-2.5">
        <span class="bg-blue-700 text-white text-xs font-bold px-2 py-0.5 rounded-full">⭐ Featured</span>
      </div>

      <!-- Duration badge -->
      <div v-if="sermon.duration || sermon.duration_display" class="absolute bottom-2.5 right-2.5 bg-black/60 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
        {{ sermon.duration || sermon.duration_display }}
      </div>

      <!-- Hover play overlay -->
      <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
        <div class="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span class="text-white text-lg ml-0.5">▶</span>
        </div>
      </div>
    </div>

    <!-- Body -->
    <div class="p-5 flex flex-col flex-1">
      <!-- Category pill -->
      <span class="inline-block bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2 w-fit">
        {{ categoryLabel }}
      </span>

      <h3 class="font-heading text-base font-bold text-navy-800 dark:text-white mb-1 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
        {{ sermon.title }}
      </h3>

      <p class="text-xs text-gray-500 dark:text-gray-400 mb-1">{{ resolvedSpeaker }} · {{ formatDate(sermon.preach_date || sermon.date) }}</p>
      <p v-if="sermon.scripture || sermon.scripture_reference" class="text-xs text-blue-600 dark:text-blue-400 italic mb-4">
        {{ sermon.scripture || sermon.scripture_reference }}
      </p>

      <div class="flex items-center justify-between mt-auto">
        <div class="flex items-center gap-3 text-xs text-gray-400 dark:text-gray-500">
          <span>👁 {{ (sermon.views_count || sermon.views || 0).toLocaleString() }}</span>
        </div>
        <RouterLink :to="`/sermons/${sermon.id}`" class="text-primary-600 dark:text-blue-500 text-sm font-semibold hover:underline">
          Listen →
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { formatDate } from '@/utils/index.js'
import { resolveMedia } from '@/services/api.js'

const props = defineProps({ sermon: { type: Object, required: true } })
const thumbError = ref(false)

// Use absolute thumbnail_url from backend serializer; fall back to raw thumbnail field resolved via media base
const thumbSrc = computed(() => {
  if (thumbError.value) return null
  // Backend serializer provides thumbnail_url as absolute URL
  if (props.sermon.thumbnail_url) return props.sermon.thumbnail_url
  // Fallback: raw thumbnail field (relative path) — resolve to absolute
  if (props.sermon.thumbnail) return resolveMedia(props.sermon.thumbnail)
  return null
})

const resolvedSpeaker = computed(() => {
  const s = props.sermon.speaker
  if (!s) return ''
  if (typeof s === 'object') return s.full_name || `${s.first_name || ''} ${s.last_name || ''}`.trim()
  return s
})

const categoryLabel = computed(() => {
  const cat = props.sermon.category_display || props.sermon.topic
  if (cat) return cat
  const c = props.sermon.category
  if (!c) return 'General'
  if (typeof c === 'object') return c.name || 'General'
  return c.charAt(0).toUpperCase() + c.slice(1)
})
</script>
