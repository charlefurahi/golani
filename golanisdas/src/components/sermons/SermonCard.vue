<template>
  <div
    class="group bg-white dark:bg-navy-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-navy-700 flex flex-col cursor-pointer"
    @click="$emit('play', sermon)"
  >
    <!-- Thumbnail -->
    <div class="relative h-44 bg-gradient-to-br from-navy-700 to-navy-900 overflow-hidden flex-shrink-0">
      <img
        v-if="sermon.thumbnail_url || sermon.thumbnail"
        :src="sermon.thumbnail_url || sermon.thumbnail"
        :alt="sermon.title"
        class="absolute inset-0 w-full h-full object-cover opacity-40 transition-opacity duration-300 group-hover:opacity-60"
      />
      <div class="absolute inset-0 flex items-center justify-center text-6xl opacity-10 select-none">🎙️</div>
      <div v-if="sermon.is_featured || sermon.featured" class="absolute top-2.5 left-2.5 bg-blue-700 text-navy-900 text-xs font-bold px-2 py-0.5 rounded-full">⭐ Featured</div>
      <div v-if="sermon.duration_display || sermon.duration" class="absolute bottom-2.5 right-2.5 bg-black/60 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
        {{ sermon.duration_display || sermon.duration }}
      </div>
      <!-- Play overlay -->
      <div class="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <div class="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-xl">
          <span class="text-navy-900 text-lg ml-0.5">▶</span>
        </div>
      </div>
    </div>

    <!-- Body -->
    <div class="p-4 flex flex-col flex-1">
      <span class="inline-block bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2 w-fit">
        {{ sermon.category_display || sermon.topic || (sermon.category && typeof sermon.category === 'object' ? sermon.category.name : sermon.category) || 'General' }}
      </span>
      <h3 class="font-bold text-navy-800 dark:text-white text-sm leading-snug mb-1.5 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-blue-500 transition-colors">
        {{ sermon.title }}
      </h3>
      <p class="text-xs text-gray-500 dark:text-gray-400 mb-1">{{ resolvedSpeaker }}</p>
      <p class="text-xs text-blue-700 dark:text-blue-500 italic mb-1">{{ sermon.scripture_reference || sermon.scripture }}</p>
      <p class="text-xs text-gray-400 dark:text-gray-500 mb-3">{{ formatDate(sermon.sermon_date || sermon.preach_date || sermon.date) }}</p>

      <div class="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-navy-700 mt-auto">
        <span class="text-xs text-gray-400 dark:text-gray-500">👁 {{ (sermon.views || sermon.views_count || 0).toLocaleString() }}</span>
        <RouterLink
          :to="`/sermons/${sermon.id}`"
          class="text-xs font-bold text-primary-600 dark:text-blue-500 hover:underline"
          @click.stop
        >Details →</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({ sermon: { type: Object, required: true } })
defineEmits(['play'])

const resolvedSpeaker = computed(() => {
  const s = props.sermon.speaker
  if (!s) return ''
  if (typeof s === 'object') return s.full_name || `${s.first_name || ''} ${s.last_name || ''}`.trim()
  return s
})

function formatDate(d) {
  if (!d) return ''
  return new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>
