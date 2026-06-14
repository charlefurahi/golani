<template>
  <div class="min-h-screen bg-gray-50 dark:bg-navy-950">

    <!-- ── Hero banner ──────────────────────────────────────────── -->
    <div class="page-hero">
      <div class="page-hero__inner">
        <div class="container-custom">
          <Breadcrumbs :crumbs="[{ to: '/sermons', label: 'Sermons' }, { label: sermon?.title || 'Sermon' }]" />
        </div>
      </div>
    </div>

    <div class="container-custom py-10">

      <!-- Loading -->
      <div v-if="loading" class="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-pulse">
        <div class="lg:col-span-2 space-y-4">
          <div class="h-72 bg-gray-200 dark:bg-navy-700 rounded-2xl"></div>
          <div class="h-6 bg-gray-200 dark:bg-navy-700 rounded w-3/4"></div>
          <div class="h-4 bg-gray-200 dark:bg-navy-700 rounded w-full"></div>
          <div class="h-4 bg-gray-200 dark:bg-navy-700 rounded w-5/6"></div>
        </div>
        <div class="h-72 bg-gray-200 dark:bg-navy-700 rounded-2xl"></div>
      </div>

      <!-- Not found -->
      <div v-else-if="!sermon" class="text-center py-24">
        <div class="text-7xl mb-4">🎙️</div>
        <h2 class="font-heading text-2xl text-navy-800 dark:text-white mb-2">Sermon Not Found</h2>
        <p class="text-gray-400 mb-6">This sermon may have been moved or removed.</p>
        <RouterLink to="/sermons" class="btn-primary">← Back to Sermons</RouterLink>
      </div>

      <!-- Sermon content -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">

        <!-- ── Main column ───────────────────────────────────────── -->
        <div class="lg:col-span-2 space-y-6">

          <!-- Thumbnail / Video area -->
          <div class="relative h-72 bg-navy-900 rounded-2xl overflow-hidden shadow-xl group">
            <img
              v-if="thumbnailUrl"
              :src="thumbnailUrl"
              :alt="sermon.title"
              class="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent"></div>
            <!-- Watch video button overlay -->
            <div class="absolute inset-0 flex items-center justify-center">
              <button
                v-if="sermon.video_url || sermon.videoUrl"
                @click="showVideo = true"
                class="w-20 h-20 bg-blue-700 hover:bg-blue-600 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110"
              >
                <span class="text-white text-3xl ml-1">▶</span>
              </button>
              <div v-else class="text-white/20 text-6xl select-none">🎙️</div>
            </div>
          </div>

          <!-- Title & Meta -->
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-3">
              <span class="badge-primary">
                {{ getCategoryName(sermon.category) || sermon.topic || 'General' }}
              </span>
              <span v-if="sermon.is_featured || sermon.featured" class="badge bg-blue-700 text-white text-xs">
                ⭐ Featured
              </span>
            </div>
            <h1 class="font-heading text-3xl md:text-4xl font-bold text-navy-800 dark:text-white mb-3 leading-tight">
              {{ sermon.title }}
            </h1>
            <p class="text-blue-700 dark:text-blue-500 italic text-base mb-2">
              📖 {{ sermon.scripture_reference || sermon.scripture }}
            </p>
            <div class="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
              <span>🎤 {{ getSpeakerName(sermon.speaker) }}</span>
              <span>·</span>
              <span>📅 {{ formatDate(sermon.sermon_date || sermon.date) }}</span>
              <span v-if="sermon.duration_display || sermon.duration">·</span>
              <span v-if="sermon.duration_display || sermon.duration">
                ⏱ {{ sermon.duration_display || sermon.duration }}
              </span>
              <span>·</span>
              <span>👁 {{ (sermon.views || 0).toLocaleString() }} views</span>
            </div>
          </div>

          <!-- Audio Player -->
          <div class="bg-white dark:bg-navy-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-navy-700">
            <h3 class="text-sm font-semibold text-navy-800 dark:text-white mb-4 flex items-center gap-2">
              🎵 Audio Player
            </h3>
            <audio
              v-if="sermon.audio_file"
              controls
              class="w-full rounded-xl"
              :src="getFileUrl(sermon.audio_file)"
            >
              Your browser does not support the audio element.
            </audio>
            <div v-else class="flex items-center gap-4 py-2">
              <div class="w-12 h-12 bg-gray-100 dark:bg-navy-700 rounded-full flex items-center justify-center opacity-50">
                <span class="text-xl">🔇</span>
              </div>
              <p class="text-sm text-gray-400">No audio file available for this sermon.</p>
            </div>
          </div>

          <!-- Description -->
          <div v-if="sermon.description" class="bg-white dark:bg-navy-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-navy-700">
            <h3 class="text-sm font-semibold text-navy-800 dark:text-white mb-3">About This Message</h3>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {{ sermon.description }}
            </p>
          </div>

          <!-- Tags -->
          <div v-if="tags.length" class="flex flex-wrap gap-2">
            <span
              v-for="tag in tags" :key="tag"
              class="badge-primary text-xs cursor-pointer hover:bg-primary-100 transition-colors"
            >#{{ tag }}</span>
          </div>
        </div>

        <!-- ── Sidebar ────────────────────────────────────────────── -->
        <div class="space-y-5">

          <!-- Details card -->
          <div class="bg-white dark:bg-navy-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-navy-700">
            <h3 class="font-semibold text-navy-800 dark:text-white mb-4 text-sm uppercase tracking-wide">
              Sermon Details
            </h3>
            <div class="space-y-3 text-sm">
              <div class="flex justify-between">
                <span class="text-gray-500 dark:text-gray-400">Speaker</span>
                <span class="font-medium text-navy-800 dark:text-white text-right">
                  {{ getSpeakerName(sermon.speaker) }}
                </span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-500 dark:text-gray-400">Date</span>
                <span class="font-medium text-navy-800 dark:text-white">
                  {{ formatDate(sermon.sermon_date || sermon.date) }}
                </span>
              </div>
              <div v-if="sermon.duration_display || sermon.duration" class="flex justify-between">
                <span class="text-gray-500 dark:text-gray-400">Duration</span>
                <span class="font-medium text-navy-800 dark:text-white">
                  {{ sermon.duration_display || sermon.duration }}
                </span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-500 dark:text-gray-400">Topic</span>
                <span class="font-medium text-navy-800 dark:text-white">
                  {{ getCategoryName(sermon.category) || sermon.topic || 'General' }}
                </span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-500 dark:text-gray-400">Views</span>
                <span class="font-medium text-navy-800 dark:text-white">
                  {{ (sermon.views || 0).toLocaleString() }}
                </span>
              </div>
            </div>
          </div>

          <!-- Action buttons -->
          <div class="bg-white dark:bg-navy-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-navy-700 flex flex-col gap-3">
            <h3 class="font-semibold text-navy-800 dark:text-white text-sm uppercase tracking-wide mb-1">
              Resources
            </h3>
            <a
              v-if="sermon.audio_file || sermon.audioUrl"
              :href="getFileUrl(sermon.audio_file || sermon.audioUrl)"
              download
              class="btn-primary btn-sm text-center"
            >⬇ Download Audio</a>
            <a
              v-if="sermon.notes_pdf"
              :href="getFileUrl(sermon.notes_pdf)"
              target="_blank"
              class="btn-outline btn-sm text-center"
            >📄 Sermon Notes (PDF)</a>
            <button
              v-if="sermon.video_url || sermon.videoUrl"
              @click="showVideo = true"
              class="btn-outline btn-sm text-center"
            >📺 Watch Video</button>
            <RouterLink to="/sermons" class="btn-outline btn-sm text-center">
              ← All Sermons
            </RouterLink>
          </div>
        </div>
      </div>
    </div>

    <!-- ── Video Modal ─────────────────────────────────────────── -->
    <Modal v-model="showVideo" :title="sermon?.title || ''" size="lg">
      <div v-if="sermon">
        <div v-if="embedUrl" class="aspect-video rounded-xl overflow-hidden">
          <iframe :src="embedUrl" class="w-full h-full" frameborder="0" allowfullscreen></iframe>
        </div>
        <div v-else class="aspect-video bg-navy-900 rounded-xl flex items-center justify-center text-white/40">
          <div class="text-center">
            <div class="text-6xl mb-3">📺</div>
            <p>No video available for this sermon.</p>
          </div>
        </div>
      </div>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { formatDate } from '@/utils/index.js'
import sermonService from '@/services/sermonService'
import Breadcrumbs from '@/components/common/Breadcrumbs.vue'
import Modal from '@/components/common/Modal.vue'

const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api/v1', '') || 'http://127.0.0.1:8000'
const route    = useRoute()

const sermon    = ref(null)
const loading   = ref(false)
const showVideo = ref(false)

onMounted(async () => {
  loading.value = true
  try {
    sermon.value = await sermonService.getById(route.params.id)
  } catch {
    sermon.value = null
  } finally {
    loading.value = false
  }
})

const thumbnailUrl = computed(() => {
  const src = sermon.value?.thumbnail || sermon.value?.image || null
  if (!src) return null
  return src.startsWith('http') ? src : BASE_URL + src
})

const tags = computed(() => {
  const t = sermon.value?.tags
  if (!t) return []
  if (Array.isArray(t)) return t
  return t.split(',').map(s => s.trim()).filter(Boolean)
})

const embedUrl = computed(() => {
  const url = sermon.value?.video_url || sermon.value?.videoUrl
  if (!url) return null
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/)
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`
  const vmMatch = url.match(/vimeo\.com\/(\d+)/)
  if (vmMatch) return `https://player.vimeo.com/video/${vmMatch[1]}`
  return url
})

function getCategoryName(cat) {
  if (!cat) return ''
  return typeof cat === 'object' ? cat.name : cat
}

function getSpeakerName(speaker) {
  if (!speaker) return 'Unknown Speaker'
  if (typeof speaker === 'object')
    return speaker.full_name || `${speaker.first_name} ${speaker.last_name}`
  return speaker
}

function getFileUrl(path) {
  if (!path) return '#'
  return path.startsWith('http') ? path : BASE_URL + path
}
</script>