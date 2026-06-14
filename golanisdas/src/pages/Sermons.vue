<template>
  <div class="min-h-screen bg-gray-50 dark:bg-navy-950">

    <!-- Hero -->
    <div class="page-hero">
      <div class="page-hero__inner">
        <div class="container-custom text-center">
          <p class="section-tag text-blue-400 mb-3">Media Library</p>
          <h1 class="font-heading text-4xl md:text-5xl font-bold text-white mb-3">Sermons & Messages</h1>
          <div class="divider-blue-center mb-4"></div>
          <p class="text-blue-200 max-w-xl mx-auto">Nourish your soul with anointed messages. Listen, download, and share the Word of God.</p>
        </div>
      </div>
    </div>

    <!-- Featured / Upcoming Sermon -->
    <section v-if="featuredSermon" class="bg-white dark:bg-navy-900 py-12">
      <div class="container-custom">
        <p class="section-tag mb-6">{{ isUpcoming(featuredSermon) ? '🔔 Coming Soon' : '⭐ Featured Message' }}</p>
        <div class="rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2" style="background: var(--gradient-card-dark)">
          <!-- Body -->
          <div class="p-8 flex flex-col gap-3 justify-center">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="inline-flex items-center gap-1 bg-blue-700 text-navy-900 text-xs font-bold px-3 py-1 rounded-full">
                {{ isUpcoming(featuredSermon) ? '🔔 Upcoming' : '⭐ Featured' }}
              </span>
              <span class="text-blue-500 text-xs font-bold uppercase tracking-widest">{{ categoryName(featuredSermon) }}</span>
            </div>
            <h2 class="font-heading text-2xl md:text-3xl font-bold text-white leading-tight">{{ featuredSermon.title }}</h2>
            <p class="text-blue-500 italic text-sm">{{ featuredSermon.scripture_reference || featuredSermon.scripture }}</p>
            <p class="text-blue-200 text-sm flex items-center gap-2 flex-wrap">
              <span>{{ speakerName(featuredSermon.speaker) }}</span>
              <span v-if="featuredSermon.preach_date || featuredSermon.sermon_date || featuredSermon.date"
                class="text-blue-300">
                · 📅 {{ fmt(featuredSermon.preach_date || featuredSermon.sermon_date || featuredSermon.date) }}
              </span>
            </p>
            <p class="text-blue-300 text-sm leading-relaxed line-clamp-3">{{ featuredSermon.description }}</p>
            <div class="flex flex-wrap gap-3 mt-2">
              <button v-if="featuredSermon.audio_file_url || featuredSermon.audio_file" @click="openPlayer(featuredSermon)"
                class="btn-primary flex items-center gap-2">▶ Listen Now</button>
              <button v-if="featuredSermon.video_url" @click="openVideo(featuredSermon)" class="btn-outline-white">📺 Watch Video</button>
              <RouterLink :to="`/sermons/${featuredSermon.id}`" class="btn-outline-white">Details →</RouterLink>
            </div>
          </div>
          <!-- Thumbnail -->
          <div class="relative min-h-52 flex items-center justify-center bg-white/5 overflow-hidden">
            <img v-if="getMediaUrl(featuredSermon.thumbnail_url || featuredSermon.thumbnail)"
              :src="getMediaUrl(featuredSermon.thumbnail_url || featuredSermon.thumbnail)"
              :alt="featuredSermon.title"
              class="absolute inset-0 w-full h-full object-cover opacity-70" />
            <!-- Speaker photo fallback -->
            <div v-else-if="featuredSermon.speaker_photo" class="absolute inset-0 flex items-center justify-center">
              <img :src="getMediaUrl(featuredSermon.speaker_photo)" :alt="speakerName(featuredSermon.speaker)"
                class="w-32 h-32 rounded-full object-cover border-4 border-gold-400/50 shadow-2xl" />
            </div>
            <div v-else class="text-8xl opacity-10 select-none">🎙️</div>
            <div v-if="featuredSermon.duration || featuredSermon.duration_display" class="absolute bottom-3 right-3 bg-black/60 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
              {{ featuredSermon.duration_display || featuredSermon.duration }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Library -->
    <section class="py-12 px-4">
      <div class="container-custom">

        <!-- Filter Bar -->
        <div class="sticky top-16 z-30 -mx-4 px-4 py-4 bg-gray-50/95 dark:bg-navy-950/95 backdrop-blur-sm border-b border-gray-100 dark:border-navy-800 mb-8">
          <div class="flex flex-col sm:flex-row gap-3 flex-wrap">
            <div class="relative flex-1 min-w-52">
              <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0"/>
              </svg>
              <input v-model="search" type="text" placeholder="Search sermons, speakers, scriptures…"
                class="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-gray-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 placeholder:text-gray-400"/>
            </div>
            <select v-model="filterCategory"
              class="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-gray-700 dark:text-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 min-w-36">
              <option value="">All Types</option>
              <option v-for="t in categories" :key="t.slug || t.id || t" :value="t.slug || t">
                {{ t.name || t }}
              </option>
            </select>
            <select v-model="filterSpeaker"
              class="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-gray-700 dark:text-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 min-w-36">
              <option value="">All Speakers</option>
              <option v-for="s in speakers" :key="s.id || s" :value="s.id || s">{{ s.full_name || s }}</option>
            </select>
          </div>
        </div>

        <!-- Skeleton -->
        <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="n in 6" :key="n" class="bg-white dark:bg-navy-800 rounded-2xl overflow-hidden animate-pulse shadow-sm">
            <div class="h-44 bg-gray-200 dark:bg-navy-700"></div>
            <div class="p-4 space-y-2">
              <div class="h-3 bg-gray-200 dark:bg-navy-700 rounded w-1/3"></div>
              <div class="h-4 bg-gray-200 dark:bg-navy-700 rounded w-4/5"></div>
              <div class="h-3 bg-gray-200 dark:bg-navy-700 rounded w-1/2"></div>
            </div>
          </div>
        </div>

        <!-- Grid -->
        <div v-else-if="sermonGrid.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="sermon in sermonGrid" :key="sermon.id"
            class="group bg-white dark:bg-navy-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-navy-700 flex flex-col">

            <!-- Thumb -->
            <div class="relative h-44 bg-gradient-to-br from-navy-700 to-navy-900 overflow-hidden cursor-pointer flex-shrink-0"
              @click="openPlayer(sermon)">
              <!-- Real thumbnail -->
              <img v-if="getMediaUrl(sermon.thumbnail_url || sermon.thumbnail)"
                :src="getMediaUrl(sermon.thumbnail_url || sermon.thumbnail)"
                :alt="sermon.title"
                class="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-300 group-hover:scale-105 transition-transform" />
              <!-- Speaker photo if no thumbnail -->
              <div v-else-if="sermon.speaker_photo" class="absolute inset-0 flex items-center justify-center">
                <img :src="getMediaUrl(sermon.speaker_photo)" :alt="speakerName(sermon.speaker)"
                  class="w-20 h-20 rounded-full object-cover border-2 border-gold-400/50" />
              </div>
              <div v-else class="absolute inset-0 flex items-center justify-center text-5xl opacity-10 select-none">🎙️</div>

              <!-- Featured / Upcoming badge -->
              <div v-if="isUpcoming(sermon)" class="absolute top-2.5 left-2.5 bg-blue-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">🔔 Upcoming</div>
              <div v-else-if="sermon.is_featured || sermon.featured" class="absolute top-2.5 left-2.5 bg-blue-700 text-navy-900 text-xs font-bold px-2 py-0.5 rounded-full">⭐ Featured</div>

              <div v-if="sermon.duration || sermon.duration_display" class="absolute bottom-2.5 right-2.5 bg-black/60 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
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
              <!-- Category type pill -->
              <span class="inline-block bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2 w-fit">
                {{ categoryName(sermon) }}
              </span>
              <h3 class="font-bold text-navy-800 dark:text-white text-sm leading-snug mb-1.5 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-blue-500 transition-colors">
                {{ sermon.title }}
              </h3>
              <p class="text-xs text-gray-500 dark:text-gray-400 mb-1">{{ speakerName(sermon.speaker) }}</p>
              <p v-if="sermon.scripture_reference || sermon.scripture" class="text-xs text-blue-700 dark:text-blue-500 italic mb-1">
                {{ sermon.scripture_reference || sermon.scripture }}
              </p>
              <p class="text-xs text-gray-400 dark:text-gray-500 mb-3">
                📅 {{ fmt(sermon.preach_date || sermon.sermon_date || sermon.date) }}
              </p>

              <div class="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-navy-700 mt-auto">
                <span class="text-xs text-gray-400 dark:text-gray-500">👁 {{ viewCount(sermon) }}</span>
                <div class="flex gap-2">
                  <button @click="openPlayer(sermon)"
                    class="bg-navy-800 dark:bg-primary-700 hover:bg-blue-700 dark:hover:bg-blue-700 text-white hover:text-navy-900 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors">
                    ▶ Listen
                  </button>
                  <RouterLink :to="`/sermons/${sermon.id}`"
                    class="border border-gray-200 dark:border-navy-600 text-gray-600 dark:text-gray-300 hover:border-navy-700 dark:hover:border-gold-500 hover:text-navy-800 dark:hover:text-blue-500 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">
                    Details
                  </RouterLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty -->
        <div v-else class="text-center py-24">
          <div class="text-6xl mb-4">🎙️</div>
          <h3 class="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">No Sermons Found</h3>
          <p class="text-gray-400 dark:text-gray-500 mb-6">Try adjusting your search or filters.</p>
          <button @click="clearFilters" class="btn-outline px-6 py-2 text-sm">Clear Filters</button>
        </div>

        <!-- Pagination -->
        <div v-if="!loading && totalPages > 1" class="flex justify-center gap-2 mt-10 flex-wrap">
          <button :disabled="page === 1" @click="goPage(page - 1)"
            class="px-4 py-2 rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-gray-600 dark:text-gray-300 text-sm font-medium disabled:opacity-40 hover:border-primary-500 transition-colors">← Prev</button>
          <button v-for="p in totalPages" :key="p" @click="goPage(p)"
            :class="['px-4 py-2 rounded-xl text-sm font-medium transition-colors',
              p === page ? 'bg-primary-600 text-white border border-primary-600'
                : 'border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-gray-600 dark:text-gray-300 hover:border-primary-500']">
            {{ p }}
          </button>
          <button :disabled="page === totalPages" @click="goPage(page + 1)"
            class="px-4 py-2 rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-gray-600 dark:text-gray-300 text-sm font-medium disabled:opacity-40 hover:border-primary-500 transition-colors">Next →</button>
        </div>
      </div>
    </section>

    <!-- Audio Player Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showPlayer && current" class="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" @click.self="showPlayer = false">
          <div class="bg-white dark:bg-navy-800 rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden">
            <div class="h-2 bg-gradient-to-r from-primary-600 to-gold-500"></div>
            <div class="p-6 text-center">
              <button @click="showPlayer = false" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 dark:bg-navy-700 text-gray-500 flex items-center justify-center text-sm hover:bg-gray-200 transition-colors">✕</button>
              <!-- Speaker/thumbnail image -->
              <div class="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-2 border-gold-400/50 shadow-xl">
                <img v-if="getMediaUrl(current.thumbnail_url || current.thumbnail)"
                  :src="getMediaUrl(current.thumbnail_url || current.thumbnail)"
                  :alt="current.title" class="w-full h-full object-cover" />
                <div v-else class="w-full h-full bg-gradient-to-br from-primary-700 to-navy-900 flex items-center justify-center text-3xl">🎙️</div>
              </div>
              <h3 class="font-heading font-bold text-navy-800 dark:text-white text-lg leading-tight mb-1">{{ current.title }}</h3>
              <p class="text-sm text-gray-500 dark:text-gray-400 mb-0.5">{{ speakerName(current.speaker) }}</p>
              <p v-if="current.scripture_reference || current.scripture" class="text-sm text-blue-700 dark:text-blue-500 italic mb-1">
                {{ current.scripture_reference || current.scripture }}
              </p>
              <p class="text-xs text-gray-400 mb-5">📅 {{ fmt(current.preach_date || current.sermon_date || current.date) }}</p>

              <audio v-if="getMediaUrl(current.audio_file_url || current.audio_file)" controls
                class="w-full rounded-xl mb-5 accent-primary-600"
                :src="getMediaUrl(current.audio_file_url || current.audio_file)"></audio>
              <div v-else class="bg-gray-50 dark:bg-navy-900 rounded-2xl p-4 mb-5 text-center">
                <p class="text-xs text-gray-400 dark:text-gray-500">No audio file attached to this sermon yet.</p>
              </div>

              <div class="flex flex-wrap justify-center gap-2">
                <a v-if="getMediaUrl(current.audio_file_url || current.audio_file)"
                  :href="getMediaUrl(current.audio_file_url || current.audio_file)" download
                  class="text-xs font-semibold border border-gray-200 dark:border-navy-600 text-gray-600 dark:text-gray-300 px-3 py-1.5 rounded-lg hover:border-primary-500 hover:text-primary-600 transition-colors">⬇ Download</a>
                <a v-if="getMediaUrl(current.notes_pdf_url || current.notes_pdf)" :href="getMediaUrl(current.notes_pdf_url || current.notes_pdf)" target="_blank"
                  class="text-xs font-semibold border border-gray-200 dark:border-navy-600 text-gray-600 dark:text-gray-300 px-3 py-1.5 rounded-lg hover:border-primary-500 hover:text-primary-600 transition-colors">📄 Notes</a>
                <RouterLink :to="`/sermons/${current.id}`"
                  class="text-xs font-bold bg-primary-700 hover:bg-primary-800 text-white px-3 py-1.5 rounded-lg transition-colors">Full Details →</RouterLink>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Video Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showVideo && current" class="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4" @click.self="showVideo = false">
          <div class="bg-white dark:bg-navy-800 rounded-2xl w-full max-w-2xl shadow-2xl relative overflow-hidden">
            <div class="h-2 bg-gradient-to-r from-primary-600 to-gold-500"></div>
            <div class="p-5">
              <button @click="showVideo = false" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 dark:bg-navy-700 text-gray-500 flex items-center justify-center text-sm hover:bg-gray-200 transition-colors">✕</button>
              <h3 class="font-bold text-navy-800 dark:text-white mb-4 pr-8">{{ current.title }}</h3>
              <div v-if="embedUrl" class="aspect-video rounded-xl overflow-hidden">
                <iframe :src="embedUrl" class="w-full h-full" frameborder="0" allowfullscreen></iframe>
              </div>
              <div v-else class="aspect-video bg-navy-900 rounded-xl flex items-center justify-center text-white/30 flex-col gap-2">
                <div class="text-5xl">📺</div>
                <p class="text-sm">No video available for this sermon.</p>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { RouterLink } from 'vue-router'

const API      = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1').replace(/\/$/, '')
const BASE_URL = API.replace(/\/api.*$/, '')

const allSermons      = ref([])
const categories      = ref([])
const speakers        = ref([])
const loading         = ref(false)
const page            = ref(1)
const totalPages      = ref(1)
const search          = ref('')
const filterCategory  = ref('')
const filterSpeaker   = ref('')
const showPlayer      = ref(false)
const showVideo       = ref(false)
const current         = ref(null)

// Track view counts locally (incremented on open)
const viewCountMap = ref({})

const featuredSermon = computed(() =>
  allSermons.value.find(s => s.is_featured || s.featured) ||
  allSermons.value.find(s => isUpcoming(s)) ||
  allSermons.value[0] || null
)

const sermonGrid = computed(() =>
  featuredSermon.value
    ? allSermons.value.filter(s => s.id !== featuredSermon.value.id)
    : allSermons.value
)

const embedUrl = computed(() => {
  const url = current.value?.video_url
  if (!url) return null
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/)
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`
  const vm = url.match(/vimeo\.com\/(\d+)/)
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`
  return url
})

function isUpcoming(sermon) {
  const d = sermon.preach_date || sermon.sermon_date || sermon.date
  if (!d) return false
  return new Date(d) > new Date()
}

function getMediaUrl(url) {
  if (!url) return null
  if (typeof url !== 'string') return null
  if (url.startsWith('http')) return url
  return BASE_URL + url
}

function viewCount(sermon) {
  const extra = viewCountMap.value[sermon.id] || 0
  return ((sermon.views_count || sermon.views || 0) + extra).toLocaleString()
}

async function fetchSermons() {
  loading.value = true
  try {
    const p = new URLSearchParams({ page: page.value })
    if (search.value)        p.set('search',   search.value)
    if (filterCategory.value) p.set('category', filterCategory.value)
    if (filterSpeaker.value)  p.set('speaker',  filterSpeaker.value)
    const res = await fetch(`${API}/sermons/?${p}`)
    if (!res.ok) throw new Error()
    const data = await res.json()
    allSermons.value = data.results ?? (Array.isArray(data) ? data : [])
    totalPages.value = data.count ? Math.ceil(data.count / 12) : 1
  } catch {
    allSermons.value = []
  } finally {
    loading.value = false
  }
}

async function fetchCategories() {
  try {
    const res = await fetch(`${API}/sermons/categories/`)
    if (res.ok) {
      const data = await res.json()
      categories.value = data.results ?? data
    }
  } catch { /* non-fatal */ }
}

async function fetchSpeakers() {
  try {
    const res = await fetch(`${API}/sermons/speakers/`)
    if (!res.ok) return
    const data = await res.json()
    speakers.value = data.results ?? data
  } catch { /* non-fatal */ }
}

onMounted(() => { fetchSermons(); fetchCategories(); fetchSpeakers() })

let debounce = null
watch(search, () => {
  clearTimeout(debounce)
  debounce = setTimeout(() => { page.value = 1; fetchSermons() }, 400)
})
watch([filterCategory, filterSpeaker], () => { page.value = 1; fetchSermons() })

function goPage(n) { page.value = n; fetchSermons(); window.scrollTo({ top: 0, behavior: 'smooth' }) }
function clearFilters() { search.value = ''; filterCategory.value = ''; filterSpeaker.value = ''; page.value = 1; fetchSermons() }

function openPlayer(s) {
  current.value = s
  showPlayer.value = true
  // Increment view count locally
  viewCountMap.value[s.id] = (viewCountMap.value[s.id] || 0) + 1
  // Fire view count to backend (best-effort)
  fetch(`${API}/sermons/${s.id}/view/`, { method: 'POST' }).catch(() => {})
}
function openVideo(s) { current.value = s; showVideo.value = true }

function speakerName(s) {
  if (!s) return ''
  if (typeof s === 'object') return s.full_name || `${s.first_name || ''} ${s.last_name || ''}`.trim()
  return s
}

function categoryName(sermon) {
  if (!sermon) return 'General'
  if (sermon.category_display) return sermon.category_display
  if (sermon.category && typeof sermon.category === 'object') return sermon.category.name
  return sermon.topic || sermon.category || 'General'
}

function fmt(d) {
  if (!d) return ''
  return new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<style scoped>
.btn-primary { background: #f5c518; color: #0d1b3e; border: none; padding: .55rem 1.25rem; border-radius: .6rem; font-weight: 700; font-size: .85rem; cursor: pointer; transition: background .2s, transform .15s; text-decoration: none; display: inline-flex; align-items: center; }
.btn-primary:hover { background: #d4a900; transform: translateY(-1px); }
.btn-outline-white { background: transparent; color: #fff; border: 1.5px solid rgba(255,255,255,.35); padding: .55rem 1.1rem; border-radius: .6rem; font-weight: 600; font-size: .85rem; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; transition: border-color .2s, color .2s; }
.btn-outline-white:hover { border-color: #f5c518; color: #f5c518; }
.fade-enter-active, .fade-leave-active { transition: opacity .2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
