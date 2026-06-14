<template>
  <div class="announcements-page">

    <!-- Hero -->
    <div class="page-hero">
      <div class="page-hero__inner">
        <div class="container-custom text-center">
          <p class="section-tag text-blue-400 mb-3">Church News</p>
          <h1 class="font-heading text-4xl md:text-5xl font-bold text-white mb-3">Announcements</h1>
          <div class="divider-blue-center mb-4"></div>
          <p class="text-blue-200 max-w-xl mx-auto">Stay informed and connected with your church family.</p>
        </div>
      </div>
    </div>

    <section class="ann-section">
      <div class="container-custom">

        <!-- Loading skeletons -->
        <div v-if="loading" class="ann-grid">
          <div v-for="n in 6" :key="n" class="ann-skeleton"></div>
        </div>

        <!-- Error state — visible so you can diagnose API issues -->
        <div v-else-if="error" class="ann-error">
          <div class="ann-error__icon">⚠️</div>
          <p class="ann-error__title">Could not load announcements</p>
          <p class="ann-error__detail">{{ error }}</p>
          <p class="ann-error__hint">
            Check: Is Django running? Is <code>VITE_API_BASE_URL</code> set in your
            <code>.env</code>? Open the browser console (F12) for the full error.
          </p>
          <button class="ann-retry-btn" @click="fetchAnnouncements">Retry</button>
        </div>

        <template v-else>

          <!-- Empty state -->
          <div v-if="!pinned.length && !unpinned.length" class="ann-empty">
            <div class="ann-empty__icon">📢</div>
            <p class="ann-empty__title">No announcements yet</p>
            <p class="ann-empty__sub">Check back soon for updates from the church.</p>
          </div>

          <!-- Pinned -->
          <div v-if="pinned.length" class="ann-section-group">
            <div class="ann-section-label">
              <span class="ann-pin-icon">📌</span>
              <span>Pinned</span>
            </div>
            <div class="ann-grid">
              <div
                v-for="ann in pinned"
                :key="ann.id"
                class="ann-card ann-card--pinned"
                :class="{ 'ann-card--clickable': ann.pdf_file_url }"
                @click="handleCardClick(ann)"
                :title="ann.pdf_file_url ? 'Click to download PDF' : ''"
              >
                <div class="ann-card__accent ann-card__accent--pinned"></div>
                <div class="ann-card__body">
                  <div class="ann-card__meta">
                    <span v-if="ann.announcement_date || ann.created_at" class="ann-card__date">
                      {{ formatDate(ann.announcement_date || ann.created_at) }}
                    </span>
                    <span class="ann-card__badge" :class="priorityClass(ann.priority)">
                      {{ priorityLabel(ann.priority) }}
                    </span>
                  </div>
                  <h3 class="ann-card__title">{{ ann.title }}</h3>
                  <div v-if="ann.pdf_file_url" class="ann-card__pdf-hint">
                    <svg class="ann-card__pdf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                    </svg>
                    Download PDF
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- All Announcements -->
          <div v-if="unpinned.length" class="ann-section-group">
            <div v-if="pinned.length" class="ann-section-label">
              <span>All Announcements</span>
              <span class="ann-count">{{ unpinned.length }}</span>
            </div>
            <div class="ann-grid">
              <div
                v-for="ann in unpinned"
                :key="ann.id"
                class="ann-card"
                :class="[`ann-card--${ann.priority || 'normal'}`, { 'ann-card--clickable': ann.pdf_file_url }]"
                @click="handleCardClick(ann)"
                :title="ann.pdf_file_url ? 'Click to download PDF' : ''"
              >
                <div class="ann-card__accent" :class="`ann-card__accent--${ann.priority || 'normal'}`"></div>
                <div class="ann-card__body">
                  <div class="ann-card__meta">
                    <span v-if="ann.announcement_date || ann.created_at" class="ann-card__date">
                      {{ formatDate(ann.announcement_date || ann.created_at) }}
                    </span>
                    <span class="ann-card__badge" :class="priorityClass(ann.priority)">
                      {{ priorityLabel(ann.priority) }}
                    </span>
                  </div>
                  <h3 class="ann-card__title">{{ ann.title }}</h3>
                  <div v-if="ann.pdf_file_url" class="ann-card__pdf-hint">
                    <svg class="ann-card__pdf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                    </svg>
                    Download PDF
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Pagination -->
          <div v-if="totalPages > 1" class="ann-pagination">
            <button
              v-for="p in totalPages" :key="p"
              @click="goToPage(p)"
              class="ann-page-btn"
              :class="{ 'ann-page-btn--active': currentPage === p }"
            >{{ p }}</button>
          </div>

        </template>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { formatDate } from '@/utils/index.js'
import announcementService from '@/services/announcementService'

const loading     = ref(false)
const error       = ref(null)       // NEW: visible error state
const currentPage = ref(1)
const totalPages  = ref(1)
const apiData     = ref([])

const pinned   = computed(() => apiData.value.filter(a => a.is_pinned))
const unpinned = computed(() => apiData.value.filter(a => !a.is_pinned))

// ── Helpers ────────────────────────────────────────────────────────────────

function priorityLabel(p) {
  return { urgent: '🚨 Urgent', high: 'High', normal: 'General', low: 'Info' }[p] || 'General'
}

function priorityClass(p) {
  return {
    urgent: 'ann-badge--urgent',
    high:   'ann-badge--high',
    normal: 'ann-badge--normal',
    low:    'ann-badge--low',
  }[p] || 'ann-badge--normal'
}

// ── Card click → direct PDF download ──────────────────────────────────────

function handleCardClick(ann) {
  // Only act when a PDF URL is actually present.
  // Non-PDF cards have cursor:default and do nothing on click.
  if (!ann.pdf_file_url) return

  // Use a hidden <a download> so the browser downloads rather than
  // navigating / previewing. window.open() is unreliable for PDFs.
  const a = document.createElement('a')
  a.href     = ann.pdf_file_url
  a.download = ann.title ? `${ann.title}.pdf` : 'announcement.pdf'
  a.target   = '_blank'
  a.rel      = 'noopener'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

// ── Data fetching ──────────────────────────────────────────────────────────

async function fetchAnnouncements() {
  loading.value = true
  error.value   = null

  try {
    // api.js interceptor returns response.data directly — no unwrapping needed.
    const res = await announcementService.getAll({
      page: currentPage.value,
      ordering: '-is_pinned,-created_at',
    })

    if (res && Array.isArray(res.results)) {
      // Paginated response: { count, results: [], next, previous }
      apiData.value    = res.results
      totalPages.value = res.count ? Math.ceil(res.count / 12) : 1
    } else if (Array.isArray(res)) {
      // Flat array response (unpaginated)
      apiData.value    = res
      totalPages.value = 1
    } else {
      const shape = (res !== undefined && res !== null)
        ? String(JSON.stringify(res)).slice(0, 200)
        : String(res)
      throw new Error(`Unexpected API response shape: ${shape}`)
    }
  } catch (e) {
    // Capture error message so it shows in the UI — not just the console.
    // This is the main reason nothing appeared before: errors were swallowed.
    error.value = e?.message || String(e) || 'Unknown error'
    console.error('[Announcements] fetch failed:', e)
  } finally {
    loading.value = false
  }
}

function goToPage(p) {
  currentPage.value = p
  fetchAnnouncements()
}

onMounted(fetchAnnouncements)
</script>

<style scoped>
/* ── Layout ─────────────────────────────────────────────── */
.ann-section {
  padding: 3.5rem 0 5rem;
  background: var(--color-bg, #f8f7f4);
  min-height: 60vh;
}
.ann-section-group { margin-bottom: 3rem; }

/* ── Section labels ─────────────────────────────────────── */
.ann-section-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #8a7a60;
  margin-bottom: 1.25rem;
}
.ann-pin-icon { font-size: 0.9rem; }
.ann-count {
  background: #e8e2d9;
  color: #7a6a50;
  border-radius: 999px;
  padding: 0.1rem 0.55rem;
  font-size: 0.65rem;
  font-weight: 700;
}

/* ── Grid ───────────────────────────────────────────────── */
.ann-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.25rem;
}

/* ── Card ───────────────────────────────────────────────── */
.ann-card {
  position: relative;
  background: #ffffff;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  cursor: default;
}
.ann-card--clickable { cursor: pointer; }
.ann-card--clickable:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 24px rgba(0,0,0,0.1);
}
.ann-card--clickable:hover .ann-card__title { color: #b8943f; }
.ann-card--clickable:hover .ann-card__pdf-hint {
  opacity: 1;
  transform: translateY(0);
}
.ann-card--pinned {
  background: linear-gradient(135deg, #fffdf8 0%, #fff9ee 100%);
  box-shadow: 0 2px 8px rgba(184,148,63,0.1), 0 6px 24px rgba(0,0,0,0.05);
}

/* ── Accent bar ─────────────────────────────────────────── */
.ann-card__accent          { width: 4px; flex-shrink: 0; background: #d1c9bb; }
.ann-card__accent--pinned  { background: linear-gradient(180deg, #2563eb, #e8c97a); }
.ann-card__accent--urgent  { background: #ef4444; }
.ann-card__accent--high    { background: #f97316; }
.ann-card__accent--normal  { background: #4f80c4; }
.ann-card__accent--low     { background: #94a3b8; }

/* ── Card body ──────────────────────────────────────────── */
.ann-card__body {
  padding: 1.1rem 1.25rem 1.1rem 1rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.ann-card__meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.ann-card__date {
  font-family: 'Cinzel', Georgia, serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #a0906e;
}

/* ── Badge ──────────────────────────────────────────────── */
.ann-card__badge {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
}
.ann-badge--urgent { background: #fee2e2; color: #b91c1c; }
.ann-badge--high   { background: #ffedd5; color: #c2410c; }
.ann-badge--normal { background: #dbeafe; color: #1d4ed8; }
.ann-badge--low    { background: #f1f5f9; color: #475569; }

/* ── Title ──────────────────────────────────────────────── */
.ann-card__title {
  font-family: 'Cinzel', Georgia, serif;
  font-size: 0.95rem;
  font-weight: 700;
  color: #2a2318;
  line-height: 1.45;
  margin: 0;
  transition: color 0.2s ease;
}

/* ── PDF hint ───────────────────────────────────────────── */
.ann-card__pdf-hint {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.7rem;
  font-weight: 600;
  color: #b8943f;
  opacity: 0.7;
  transform: translateY(2px);
  transition: opacity 0.2s ease, transform 0.2s ease;
  margin-top: 0.15rem;
}
.ann-card__pdf-icon { width: 0.85rem; height: 0.85rem; flex-shrink: 0; }

/* ── Skeleton ───────────────────────────────────────────── */
.ann-skeleton {
  height: 96px;
  border-radius: 1rem;
  background: linear-gradient(90deg, #f0ede8 25%, #e8e4de 50%, #f0ede8 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
}
@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* ── Error state ────────────────────────────────────────── */
.ann-error {
  text-align: center;
  padding: 4rem 1rem;
  background: #fff8f8;
  border: 1.5px dashed #fca5a5;
  border-radius: 1rem;
}
.ann-error__icon  { font-size: 2.5rem; margin-bottom: 0.75rem; }
.ann-error__title { font-family: 'Cinzel', Georgia, serif; font-size: 1.1rem; font-weight: 700; color: #b91c1c; margin-bottom: 0.4rem; }
.ann-error__detail {
  font-family: monospace;
  font-size: 0.78rem;
  color: #7f1d1d;
  background: #fee2e2;
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  margin: 0.5rem auto;
  max-width: 520px;
  word-break: break-all;
}
.ann-error__hint {
  font-size: 0.82rem;
  color: #6b5e47;
  margin-top: 0.75rem;
  line-height: 1.6;
}
.ann-error__hint code { background: #f3f0ea; padding: 0.1rem 0.35rem; border-radius: 0.3rem; font-size: 0.78rem; }
.ann-retry-btn {
  margin-top: 1.25rem;
  padding: 0.5rem 1.5rem;
  border-radius: 999px;
  border: 1.5px solid #b8943f;
  background: transparent;
  color: #b8943f;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background 0.18s, color 0.18s;
}
.ann-retry-btn:hover { background: #b8943f; color: #fff; }

/* ── Empty state ────────────────────────────────────────── */
.ann-empty { text-align: center; padding: 5rem 0; }
.ann-empty__icon  { font-size: 3.5rem; margin-bottom: 1rem; }
.ann-empty__title { font-family: 'Cinzel', Georgia, serif; font-size: 1.2rem; font-weight: 700; color: #6b5e47; margin-bottom: 0.5rem; }
.ann-empty__sub   { font-size: 0.9rem; color: #a09080; }

/* ── Pagination ─────────────────────────────────────────── */
.ann-pagination { display: flex; justify-content: center; gap: 0.5rem; margin-top: 2.5rem; }
.ann-page-btn {
  width: 2.2rem; height: 2.2rem;
  border-radius: 50%;
  border: 1.5px solid #d4c9b5;
  background: #fff;
  color: #6b5e47;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;
  font-family: 'Cinzel', Georgia, serif;
}
.ann-page-btn:hover { border-color: #b8943f; color: #b8943f; }
.ann-page-btn--active { background: #b8943f; border-color: #b8943f; color: #fff; }

/* ── Dark mode ──────────────────────────────────────────── */
@media (prefers-color-scheme: dark) {
  .ann-section      { background: #0f1520; }
  .ann-card         { background: #1a2235; }
  .ann-card--pinned { background: linear-gradient(135deg, #1e1a10, #241f10); }
  .ann-card__title  { color: #ede8df; }
  .ann-card__date   { color: #c4a96a; }
  .ann-card__pdf-hint { color: #d4a93c; }
  .ann-section-label  { color: #c4a96a; }
  .ann-count          { background: #2a2210; color: #c4a96a; }
  .ann-skeleton       { background: linear-gradient(90deg, #1e2535 25%, #242d42 50%, #1e2535 75%); background-size: 200% 100%; }
  .ann-empty__title   { color: #c4a96a; }
  .ann-empty__sub     { color: #7a6a50; }
  .ann-page-btn       { background: #1a2235; border-color: #2e3a50; color: #c4a96a; }
  .ann-page-btn--active { background: #b8943f; border-color: #b8943f; color: #fff; }
  .ann-badge--normal  { background: #1e3058; color: #93bbf5; }
  .ann-badge--high    { background: #3a1e10; color: #fb923c; }
  .ann-badge--urgent  { background: #3a1010; color: #f87171; }
  .ann-badge--low     { background: #1e2535; color: #94a3b8; }
  .ann-error          { background: #1a0f0f; border-color: #7f1d1d; }
  .ann-error__title   { color: #f87171; }
  .ann-error__detail  { background: #2a1010; color: #fca5a5; }
  .ann-error__hint    { color: #c4a96a; }
  .ann-error__hint code { background: #2a2210; }
}
</style>
