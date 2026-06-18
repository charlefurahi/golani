<template>
  <div class="events-page">

    <!-- ══ HERO ══════════════════════════════════════════════════════════════ -->
    <section class="events-hero">
      <div class="events-hero__bg">
        <div class="events-hero__bg-orb events-hero__bg-orb--1"></div>
        <div class="events-hero__bg-orb events-hero__bg-orb--2"></div>
      </div>
      <div class="container-custom events-hero__inner">
        <span class="events-hero__eyebrow">Church Calendar</span>
        <h1 class="events-hero__title">Church Events</h1>
        <div class="divider-blue-center"></div>
        <p class="events-hero__sub">Stay connected with everything happening in our church community.</p>
        <div class="events-hero__stats">
          <div class="hero-stat">
            <strong>{{ events.length }}</strong>
            <span>Events Listed</span>
          </div>
          <div class="hero-stat-divider"></div>
          <div class="hero-stat">
            <strong>{{ upcomingCount }}</strong>
            <span>Upcoming</span>
          </div>
          <div class="hero-stat-divider"></div>
          <div class="hero-stat">
            <strong>{{ categoryObjects.length }}</strong>
            <span>Categories</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ FEATURED EVENT — POSTER STYLE ══════════════════════════════════════ -->
    <section v-if="featuredEvent" class="featured-strip">
      <div class="container-custom">
        <div
          class="featured-poster"
          :style="featuredStyle"
          @click="viewEvent(featuredEvent)"
        >
          <!-- Background banner -->
          <div class="featured-poster__bg">
            <img
              v-if="getBannerUrl(featuredEvent)"
              :src="getBannerUrl(featuredEvent)"
              :alt="featuredEvent.title"
              class="featured-poster__bg-img"
              @error="(e) => e.target.style.display = 'none'"
            />
            <div class="featured-poster__bg-overlay"></div>
          </div>

          <!-- Featured badge -->
          <div class="featured-poster__top-row">
            <span class="featured-poster__star-badge">⭐ Featured Event</span>
            <span class="featured-poster__category">{{ getCategoryName(featuredEvent) }}</span>
          </div>

          <!-- Subtitle -->
          <p v-if="featuredEvent.subtitle" class="featured-poster__subtitle">
            {{ featuredEvent.subtitle }}
          </p>

          <!-- Title -->
          <h2 class="featured-poster__title">{{ featuredEvent.title }}</h2>

          <!-- Bible verse -->
          <p v-if="featuredEvent.bible_verse" class="featured-poster__verse">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
            {{ featuredEvent.bible_verse }}
          </p>

          <!-- Speaker + date info row -->
          <div class="featured-poster__info-row">
            <!-- Speaker block -->
            <div v-if="featuredEvent.speaker_name" class="featured-poster__speaker">
              <div class="featured-poster__speaker-avatar">
                <img
                  v-if="featuredEvent.speaker_image_url"
                  :src="featuredEvent.speaker_image_url"
                  :alt="featuredEvent.speaker_name"
                  @error="(e) => e.target.style.display = 'none'"
                />
                <span v-else class="featured-poster__speaker-initials">
                  {{ initials(featuredEvent.speaker_name) }}
                </span>
              </div>
              <div class="featured-poster__speaker-text">
                <span class="featured-poster__speaker-label">Speaker</span>
                <span class="featured-poster__speaker-name">{{ featuredEvent.speaker_name }}</span>
              </div>
            </div>

            <!-- Date / time / location -->
            <div class="featured-poster__meta">
              <div class="featured-poster__meta-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                {{ formatDate(featuredEvent.start_date) }}
              </div>
              <div class="featured-poster__meta-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                {{ getTime(featuredEvent.start_date) }}
              </div>
              <div v-if="featuredEvent.location || featuredEvent.is_online" class="featured-poster__meta-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                {{ featuredEvent.is_online ? (featuredEvent.location || 'Online') : featuredEvent.location }}
              </div>
            </div>
          </div>

          <button class="featured-poster__cta">
            View Details &amp; RSVP
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="15" height="15">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
        </div>
      </div>
    </section>

    <!-- ══ MAIN SECTION ═══════════════════════════════════════════════════════ -->
    <section class="events-main section bg-white dark:bg-navy-900">
      <div class="container-custom">

        <!-- Toolbar -->
        <div class="events-toolbar">
          <div class="search-wrap">
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              v-model="search"
              type="text"
              placeholder="Search events by title, speaker, location..."
              class="search-input"
            />
            <button v-if="search" class="search-clear" @click="search = ''">✕</button>
          </div>
          <div class="toolbar-right">
            <!-- Category pills -->
            <div class="category-pills">
              <button
                @click="activeCategory = 'All'"
                :class="['cat-pill', { 'cat-pill--active': activeCategory === 'All' }]"
              >All</button>
              <button
                v-for="cat in categoryObjects"
                :key="cat.slug || cat.name"
                @click="activeCategory = cat.name"
                :class="['cat-pill', { 'cat-pill--active': activeCategory === cat.name }]"
                :style="activeCategory === cat.name && cat.color
                  ? { background: cat.color, borderColor: cat.color, color: '#fff' }
                  : {}"
              >{{ cat.name }}</button>
            </div>
            <!-- View toggle -->
            <div class="view-toggle">
              <button :class="['view-btn', { active: viewMode === 'grid' }]" @click="viewMode = 'grid'" title="Grid">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                  <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
                </svg>
              </button>
              <button :class="['view-btn', { active: viewMode === 'list' }]" @click="viewMode = 'list'" title="List">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <rect x="3" y="4" width="18" height="2"/><rect x="3" y="11" width="18" height="2"/>
                  <rect x="3" y="18" width="18" height="2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Active filters -->
        <div v-if="activeCategory !== 'All' || search" class="active-filters">
          <span class="active-filter-label">Filters:</span>
          <span v-if="activeCategory !== 'All'" class="active-filter-tag">
            {{ activeCategory }}<button @click="activeCategory = 'All'">✕</button>
          </span>
          <span v-if="search" class="active-filter-tag">
            "{{ search }}"<button @click="search = ''">✕</button>
          </span>
          <button class="clear-all-btn" @click="activeCategory = 'All'; search = ''">Clear all</button>
        </div>

        <!-- Error -->
        <div v-if="error && !loading" class="error-banner">
          <span>⚠️</span>
          <p>Could not reach server. Please check your connection.</p>
        </div>

        <!-- Skeletons -->
        <div v-if="loading" class="events-grid events-grid--grid">
          <div v-for="n in 6" :key="n" class="skeleton-card">
            <div class="skeleton-thumb"></div>
            <div class="skeleton-body">
              <div class="skeleton-line" style="width:40%"></div>
              <div class="skeleton-line" style="width:75%"></div>
              <div class="skeleton-line" style="width:55%"></div>
              <div class="skeleton-line" style="width:100%"></div>
            </div>
          </div>
        </div>

        <!-- Events grid -->
        <div
          v-if="!loading && filteredEvents.length"
          :class="['events-grid', viewMode === 'list' ? 'events-grid--list' : 'events-grid--grid']"
        >
          <EventCard
            v-for="event in filteredEvents"
            :key="event.id"
            :event="event"
            :class="viewMode === 'list' ? 'card-list-mode' : ''"
            @click="viewEvent(event)"
          />
        </div>

        <!-- Empty state -->
        <div v-if="!loading && !filteredEvents.length" class="empty-state">
          <div class="empty-state__icon">📅</div>
          <h3>No events found</h3>
          <p v-if="search || activeCategory !== 'All'">Try adjusting your filters.</p>
          <p v-else>No upcoming events right now. Check back soon!</p>
          <button
            v-if="activeCategory !== 'All' || search"
            class="btn-primary mt-6"
            @click="activeCategory = 'All'; search = ''"
          >Clear filters</button>
        </div>

        <!-- Pagination -->
        <div v-if="!loading && totalPages > 1" class="pagination">
          <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--; fetchEvents()">← Prev</button>
          <div class="page-numbers">
            <button
              v-for="p in totalPages"
              :key="p"
              @click="currentPage = p; fetchEvents()"
              :class="['page-num', { active: currentPage === p }]"
            >{{ p }}</button>
          </div>
          <button class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++; fetchEvents()">Next →</button>
        </div>

      </div>
    </section>

    <!-- ══ EVENT DETAIL MODAL — POSTER STYLE ══════════════════════════════════ -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="showDetail" class="modal-overlay" @click.self="showDetail = false">
          <div class="event-modal" role="dialog" aria-modal="true">
            <button class="modal-close-btn" @click="showDetail = false" aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>

            <div v-if="selectedEvent">
              <!-- Poster-style hero -->
              <div
                class="event-modal__poster"
                :style="selectedEvent.theme_color
                  ? { '--modal-accent': selectedEvent.theme_color }
                  : {}"
              >
                <img
                  v-if="getBannerUrl(selectedEvent)"
                  :src="getBannerUrl(selectedEvent)"
                  :alt="selectedEvent.title"
                  class="event-modal__poster-bg"
                  @error="(e) => e.target.style.display = 'none'"
                />
                <div class="event-modal__poster-overlay"></div>

                <!-- Poster content -->
                <div class="event-modal__poster-content">
                  <div class="modal-poster-badges">
                    <span class="modal-badge-category">{{ getCategoryName(selectedEvent) }}</span>
                    <span v-if="selectedEvent.is_featured" class="modal-badge-featured">⭐ Featured</span>
                    <span v-if="selectedEvent.is_online" class="modal-badge-online">🌐 Online</span>
                  </div>

                  <!-- Subtitle -->
                  <p v-if="selectedEvent.subtitle" class="modal-poster-subtitle">{{ selectedEvent.subtitle }}</p>

                  <!-- Title -->
                  <h2 class="modal-poster-title">{{ selectedEvent.title }}</h2>

                  <!-- Bible verse -->
                  <p v-if="selectedEvent.bible_verse" class="modal-poster-verse">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                    </svg>
                    {{ selectedEvent.bible_verse }}
                  </p>

                  <!-- Speaker row -->
                  <div v-if="selectedEvent.speaker_name" class="modal-poster-speaker">
                    <div class="modal-poster-speaker-avatar">
                      <img
                        v-if="selectedEvent.speaker_image_url"
                        :src="selectedEvent.speaker_image_url"
                        :alt="selectedEvent.speaker_name"
                        @error="(e) => e.target.style.display = 'none'"
                      />
                      <span v-else>{{ initials(selectedEvent.speaker_name) }}</span>
                    </div>
                    <div>
                      <p class="modal-poster-speaker-label">Speaker</p>
                      <p class="modal-poster-speaker-name">{{ selectedEvent.speaker_name }}</p>
                    </div>
                  </div>
                </div>

                <!-- Date chip -->
                <div class="modal-date-chip">
                  <span>{{ getMonthFull(selectedEvent.start_date) }}</span>
                  <strong>{{ getDay(selectedEvent.start_date) }}</strong>
                </div>
              </div>

              <!-- Content grid -->
              <div class="event-modal__content">
                <!-- Left: description + actions -->
                <div class="event-modal__left">
                  <p class="event-modal__desc">{{ selectedEvent.description }}</p>

                  <a
                    v-if="selectedEvent.is_online && selectedEvent.online_url"
                    :href="selectedEvent.online_url"
                    target="_blank"
                    class="btn-online"
                  >🌐 Join Online Stream →</a>

                  <button
                    v-if="selectedEvent.rsvp_required"
                    class="btn-rsvp-main"
                    @click="showDetail = false; rsvpEvent = selectedEvent; showRSVP = true"
                  >
                    Register / RSVP for this Event
                  </button>
                </div>

                <!-- Right: details + share -->
                <div class="event-modal__right">
                  <div class="event-detail-card">
                    <h4 class="detail-card-title">Event Details</h4>
                    <div class="detail-row">
                      <span class="detail-icon">📅</span>
                      <div>
                        <p class="detail-label">Date</p>
                        <p class="detail-value">{{ formatDate(selectedEvent.start_date) }}</p>
                        <p v-if="selectedEvent.end_date" class="detail-sub">Ends: {{ formatDate(selectedEvent.end_date) }}</p>
                      </div>
                    </div>
                    <div class="detail-row">
                      <span class="detail-icon">🕐</span>
                      <div>
                        <p class="detail-label">Time</p>
                        <p class="detail-value">{{ getTime(selectedEvent.start_date) }}</p>
                      </div>
                    </div>
                    <div class="detail-row">
                      <span class="detail-icon">📍</span>
                      <div>
                        <p class="detail-label">Location</p>
                        <p class="detail-value">
                          {{ selectedEvent.location || (selectedEvent.is_online ? 'Online Event' : 'TBA') }}
                        </p>
                      </div>
                    </div>
                    <div v-if="selectedEvent.organizer" class="detail-row">
                      <span class="detail-icon">👤</span>
                      <div>
                        <p class="detail-label">Organizer</p>
                        <p class="detail-value">{{ selectedEvent.organizer }}</p>
                      </div>
                    </div>
                    <div v-if="selectedEvent.contact_email" class="detail-row">
                      <span class="detail-icon">✉️</span>
                      <div>
                        <p class="detail-label">Contact</p>
                        <a :href="`mailto:${selectedEvent.contact_email}`" class="detail-link">
                          {{ selectedEvent.contact_email }}
                        </a>
                      </div>
                    </div>
                    <div v-if="selectedEvent.max_attendees" class="detail-capacity">
                      <div class="capacity-header">
                        <span>👥 Registration</span>
                        <strong>{{ selectedEvent.rsvp_count ?? 0 }} / {{ selectedEvent.max_attendees }}</strong>
                      </div>
                      <div class="capacity-bar">
                        <div class="capacity-fill" :style="{ width: getCapacityPct(selectedEvent) + '%' }"></div>
                      </div>
                    </div>
                  </div>

                  <div class="share-card">
                    <h4 class="detail-card-title">Share Event</h4>
                    <div class="share-btns">
                      <button class="share-btn share-wa" @click="shareEvent(selectedEvent, 'whatsapp')">WhatsApp</button>
                      <button class="share-btn share-fb" @click="shareEvent(selectedEvent, 'facebook')">Facebook</button>
                      <button class="share-btn share-copy" @click="copyLink">{{ copied ? 'Copied! ✓' : 'Copy Link' }}</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- ══ RSVP MODAL ══════════════════════════════════════════════════════════ -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="showRSVP" class="modal-overlay" @click.self="showRSVP = false">
          <div class="rsvp-modal" role="dialog" aria-modal="true">
            <div class="rsvp-modal__header">
              <h3>Register for Event</h3>
              <button @click="showRSVP = false" class="modal-close-btn" style="position:static;box-shadow:none;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div class="rsvp-modal__body" v-if="rsvpEvent">
              <div v-if="rsvpDone" class="rsvp-success">
                <div class="rsvp-success__icon">🙏</div>
                <h4>Registered Successfully!</h4>
                <p>You're set for <strong>{{ rsvpEvent.title }}</strong>. God bless you!</p>
              </div>
              <template v-else>
                <div class="rsvp-event-info">
                  <span class="rsvp-event-name">{{ rsvpEvent.title }}</span>
                  <span class="rsvp-event-date">{{ formatDate(rsvpEvent.start_date) }}</span>
                </div>
                <div class="rsvp-form">
                  <div class="rsvp-form__row">
                    <div class="rsvp-field">
                      <label>Full Name <span class="required">*</span></label>
                      <input v-model="rsvpForm.name" type="text" placeholder="Your full name" />
                    </div>
                    <div class="rsvp-field">
                      <label>Phone <span class="required">*</span></label>
                      <input v-model="rsvpForm.phone" type="tel" placeholder="+255 7xx xxx xxx" />
                    </div>
                  </div>
                  <div class="rsvp-field">
                    <label>Email <span class="optional">(optional)</span></label>
                    <input v-model="rsvpForm.email" type="email" placeholder="you@example.com" />
                  </div>
                  <div class="rsvp-field">
                    <label>Additional Guests</label>
                    <select v-model="rsvpForm.guests">
                      <option v-for="n in 10" :key="n-1" :value="n-1">
                        {{ n-1 === 0 ? 'Just me' : n-1 + ' guest' + (n-1 > 1 ? 's' : '') }}
                      </option>
                    </select>
                  </div>
                  <div class="rsvp-field">
                    <label>Notes <span class="optional">(optional)</span></label>
                    <textarea v-model="rsvpForm.notes" rows="2" placeholder="Any special requests..."></textarea>
                  </div>
                  <p v-if="rsvpError" class="rsvp-error">⚠️ {{ rsvpError }}</p>
                  <button
                    type="button"
                    :disabled="rsvpLoading"
                    class="rsvp-submit-btn"
                    @click="submitRSVP"
                  >
                    <svg
                      v-if="rsvpLoading"
                      viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                      width="18" height="18"
                      style="animation:spin .8s linear infinite"
                    >
                      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                    </svg>
                    {{ rsvpLoading ? 'Submitting...' : 'Confirm Registration' }}
                  </button>
                </div>
              </template>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { formatDate } from '@/utils/index.js'
import eventService from '@/services/eventService'
import EventCard from '@/components/events/EventCard.vue'

const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api/v1', '') || 'http://127.0.0.1:8000'

// ── State ──────────────────────────────────────────────────────────────────────
const search         = ref('')
const activeCategory = ref('All')
const viewMode       = ref('grid')
const loading        = ref(false)
const error          = ref(null)
const currentPage    = ref(1)
const totalPages     = ref(1)
const apiEvents      = ref([])
const apiCategories  = ref([])
const showDetail     = ref(false)
const showRSVP       = ref(false)
const selectedEvent  = ref(null)
const rsvpEvent      = ref(null)
const rsvpDone       = ref(false)
const rsvpLoading    = ref(false)
const rsvpError      = ref(null)
const copied         = ref(false)
const rsvpForm       = ref({ name: '', phone: '', email: '', guests: 0, notes: '' })

// ── Data ───────────────────────────────────────────────────────────────────────
const events = computed(() => apiEvents.value)

const categoryObjects = computed(() => apiCategories.value)

const allCategories = computed(() => ['All', ...categoryObjects.value.map(c => c.name)])

// ── Filtered ───────────────────────────────────────────────────────────────────
const filteredEvents = computed(() =>
  events.value.filter(e => {
    const catName = typeof e.category === 'object' ? e.category?.name : e.category
    const matchCat = activeCategory.value === 'All' || catName === activeCategory.value
    const q = search.value.toLowerCase()
    const matchSearch =
      !q ||
      e.title.toLowerCase().includes(q) ||
      (e.description || '').toLowerCase().includes(q) ||
      (e.location || '').toLowerCase().includes(q) ||
      (e.speaker_name || '').toLowerCase().includes(q)
    return matchCat && matchSearch
  })
)

const featuredEvent = computed(() =>
  events.value.find(e => e.is_featured) || null
)

const upcomingCount = computed(() =>
  events.value.filter(e => e.status === 'upcoming' || !e.status).length
)

// ── Featured card accent style ────────────────────────────────────────────────
const featuredStyle = computed(() => {
  if (!featuredEvent.value) return {}
  const accent = featuredEvent.value.theme_color ||
    (typeof featuredEvent.value.category === 'object' && featuredEvent.value.category?.color) ||
    '#3b82f6'
  return { '--featured-accent': accent }
})

// ── Fetch ──────────────────────────────────────────────────────────────────────
async function fetchEvents() {
  loading.value = true
  error.value   = null
  try {
    const params = { page: currentPage.value, page_size: 24 }
    if (search.value) params.search = search.value

    // Try endpoints in priority order — getAll first so ALL admin uploads show,
    // then special endpoints as fallback.
    let eventsRes = null
    const endpoints = [
      () => eventService.getAll({ ...params, ordering: 'start_date' }),
      () => eventService.getAllEvents({ ...params, ordering: 'start_date' }),
      () => eventService.getUpcoming(params),
    ]
    for (const fn of endpoints) {
      try {
        eventsRes = await fn()
        // Accept if we got any kind of response with data
        if (eventsRes !== undefined && eventsRes !== null) break
      } catch { /* try next */ }
    }

    if (!eventsRes) throw new Error('Could not reach the events API. Check your server connection.')

    let catsRes = []
    try { catsRes = await eventService.getCategories() } catch { /* non-fatal */ }

    // Handle both paginated { results, count } and plain array responses
    const raw = eventsRes.results ?? eventsRes
    apiEvents.value     = Array.isArray(raw) ? raw : []
    totalPages.value    = eventsRes.count
      ? Math.ceil(eventsRes.count / (params.page_size || 12))
      : 1
    apiCategories.value = Array.isArray(catsRes) ? catsRes : (catsRes.results ?? [])
  } catch (err) {
    error.value = err?.message || 'Could not load events'
    apiEvents.value = []
  } finally {
    loading.value = false
  }
}

onMounted(fetchEvents)

// ── Image helpers ──────────────────────────────────────────────────────────────
function getBannerUrl(event) {
  const src = event.banner_url || event.thumbnail_url || event.banner || event.thumbnail || null
  if (!src) return null
  if (src.startsWith('http')) return src
  return BASE_URL + src
}

// ── Category helpers ───────────────────────────────────────────────────────────
function getCategoryName(event) {
  if (!event.category) return 'General'
  return typeof event.category === 'object' ? event.category.name : event.category
}

// ── Date / time ────────────────────────────────────────────────────────────────
function getDay(d)       { return d ? new Date(d).getDate() : '--' }
function getMonthFull(d) { return d ? new Date(d).toLocaleString('en', { month: 'long' }).toUpperCase() : '---' }
function getTime(d) {
  if (!d) return ''
  return new Date(d).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })
}
function getCapacityPct(event) {
  const reg = event.rsvp_count ?? 0
  const cap = event.max_attendees || 1
  return Math.min((reg / cap) * 100, 100)
}

// ── Speaker initials ──────────────────────────────────────────────────────────
function initials(name) {
  return (name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('')
}

// ── Actions ────────────────────────────────────────────────────────────────────
function viewEvent(event) {
  selectedEvent.value = event
  showDetail.value = true
}

async function submitRSVP() {
  if (!rsvpEvent.value) return
  if (!rsvpForm.value.name || !rsvpForm.value.phone) {
    rsvpError.value = 'Name and phone are required.'
    return
  }
  rsvpLoading.value = true
  rsvpError.value   = null
  try {
    await eventService.rsvp(rsvpEvent.value.id, { ...rsvpForm.value })
    rsvpDone.value = true
    setTimeout(() => {
      showRSVP.value = false
      rsvpDone.value = false
      rsvpForm.value = { name: '', phone: '', email: '', guests: 0, notes: '' }
    }, 2500)
  } catch (err) {
    const data = err?.response?.data || err
    const msg  = data?.email?.[0] || data?.detail || data?.message || null
    if (msg?.toLowerCase().includes('already')) {
      rsvpError.value = 'You are already registered for this event.'
    } else if (msg) {
      rsvpError.value = msg
    } else {
      rsvpDone.value = true
      setTimeout(() => { showRSVP.value = false; rsvpDone.value = false }, 2500)
    }
  } finally {
    rsvpLoading.value = false
  }
}

function shareEvent(event, platform) {
  const url  = encodeURIComponent(window.location.origin + '/events/' + event.id)
  const text = encodeURIComponent(`Join us for "${event.title}" at Golani Adventist Church!`)
  if (platform === 'whatsapp') window.open(`https://wa.me/?text=${text}%20${url}`, '_blank')
  if (platform === 'facebook') window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank')
}
function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  })
}
</script>


<style scoped>
/* ─── CSS Variables ─────────────────────────────────────────────────────── */
.events-page {
  --primary-navy:    #0A1628;
  --accent-gold:     #C9A84C;
  --border-light:    #e8edf4;
  --text-muted:      #6b7280;
  --bg-white:        #ffffff;
  --bg-offwhite:     #f8fafc;
}

/* ─── HERO — stays navy for impact ─────────────────────────────────────── */
.events-hero {
  position: relative;
  padding: 100px 0 72px;
  background: linear-gradient(135deg, #0d2137 0%, #1e3f60 50%, #0a1525 100%);
  overflow: hidden;
}
.events-hero__bg { position: absolute; inset: 0; pointer-events: none; }
.events-hero__bg-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: .1;
}
.events-hero__bg-orb--1 {
  width: 500px; height: 500px;
  background: #C9A84C;
  top: -100px; right: -100px;
}
.events-hero__bg-orb--2 {
  width: 300px; height: 300px;
  background: #3b82f6;
  bottom: -60px; left: 10%;
}
.events-hero__inner { position: relative; z-index: 1; text-align: center; }
.events-hero__eyebrow {
  display: inline-block;
  font-family: 'Poppins', system-ui, sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #C9A84C;
  margin-bottom: 14px;
}
.events-hero__title {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(36px, 6vw, 64px);
  font-weight: 900;
  color: #fff;
  margin-bottom: 6px;
}
.divider-blue-center {
  width: 56px; height: 3px;
  background: linear-gradient(90deg, #C9A84C, #E8C97A);
  border-radius: 2px;
  margin: 14px auto 18px;
}
.events-hero__sub {
  font-size: 16px;
  color: rgba(255,255,255,.65);
  max-width: 480px;
  margin: 0 auto 36px;
}
.events-hero__stats {
  display: inline-flex;
  align-items: center;
  background: rgba(255,255,255,.06);
  border: 1px solid rgba(201,168,76,.2);
  border-radius: 16px;
  padding: 18px 0;
}
.hero-stat { padding: 0 28px; text-align: center; }
.hero-stat strong {
  display: block;
  font-family: 'Cinzel', Georgia, serif;
  font-size: 26px;
  color: #C9A84C;
}
.hero-stat span {
  font-size: 11px;
  color: rgba(255,255,255,.5);
  letter-spacing: 1px;
  text-transform: uppercase;
}
.hero-stat-divider { width: 1px; height: 36px; background: rgba(201,168,76,.2); }

/* ─── FEATURED STRIP — white background with navy poster card ───────────── */
.featured-strip {
  background: #ffffff;
  padding: 40px 0;
  border-bottom: 1px solid var(--border-light);
}

.featured-poster {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  min-height: 320px;
  cursor: pointer;
  /* Default navy bg if no banner image */
  background: var(--primary-navy, #0A1628);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 32px 36px;
  box-shadow: 0 8px 40px rgba(10,22,40,.18);
  border: 1px solid rgba(10,22,40,.08);
  transition: transform .3s, box-shadow .3s;
}
.featured-poster:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 60px rgba(10,22,40,.24);
}

.featured-poster__bg { position: absolute; inset: 0; }
.featured-poster__bg-img {
  width: 100%; height: 100%;
  object-fit: cover;
  /* Slightly more visible so the photo shows through the overlay */
  opacity: .35;
  transition: opacity .4s;
}
.featured-poster:hover .featured-poster__bg-img { opacity: .45; }
.featured-poster__bg-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(
    140deg,
    rgba(10,22,40,.25) 0%,
    rgba(10,22,40,.70) 45%,
    rgba(10,22,40,.96) 100%
  );
}

.featured-poster__top-row {
  position: absolute;
  top: 24px; left: 28px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  z-index: 2;
}
.featured-poster__star-badge {
  background: #C9A84C;
  color: #0A1628;
  font-size: 11px;
  font-weight: 800;
  padding: 5px 14px;
  border-radius: 100px;
  letter-spacing: .6px;
}
.featured-poster__category {
  background: rgba(255,255,255,.15);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 100px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  border: 1px solid rgba(255,255,255,.25);
  backdrop-filter: blur(4px);
}

.featured-poster__subtitle {
  position: relative; z-index: 2;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: #C9A84C;
  margin: 0 0 6px;
}
.featured-poster__title {
  position: relative; z-index: 2;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(24px, 3.5vw, 38px);
  font-weight: 800;
  color: #ffffff;
  line-height: 1.2;
  margin: 0 0 10px;
}
.featured-poster__verse {
  position: relative; z-index: 2;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: rgba(255,255,255,.7);
  font-style: italic;
  margin: 0 0 16px;
}

.featured-poster__info-row {
  position: relative; z-index: 2;
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}
.featured-poster__speaker {
  display: flex; align-items: center; gap: 10px;
}
.featured-poster__speaker-avatar {
  width: 44px; height: 44px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid #C9A84C;
  background: rgba(255,255,255,.1);
  flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
}
.featured-poster__speaker-avatar img {
  width: 100%; height: 100%; object-fit: cover;
}
.featured-poster__speaker-initials {
  font-size: 14px; font-weight: 700; color: #C9A84C;
}
.featured-poster__speaker-text { display: flex; flex-direction: column; }
.featured-poster__speaker-label {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: rgba(255,255,255,.5);
}
.featured-poster__speaker-name {
  font-size: 14px; font-weight: 700; color: #fff;
}

.featured-poster__meta {
  display: flex; flex-direction: column; gap: 5px;
}
.featured-poster__meta-item {
  display: flex; align-items: center; gap: 6px;
  font-size: 13px; color: rgba(255,255,255,.75);
}

.featured-poster__cta {
  position: relative; z-index: 2;
  display: inline-flex; align-items: center; gap: 8px;
  background: #ffffff;
  color: #0A1628;
  border: none;
  padding: 12px 24px;
  border-radius: 100px;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  transition: all .25s;
  align-self: flex-start;
  box-shadow: 0 4px 16px rgba(0,0,0,.15);
}
.featured-poster__cta:hover {
  background: #C9A84C;
  color: #0A1628;
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(201,168,76,.4);
}

/* ─── MAIN SECTION — white background ──────────────────────────────────── */
.events-main {
  background: #f8fafc !important;
  padding: 40px 0 64px;
}

/* ─── TOOLBAR ─────────────────────────────────────────────────────────────── */
.events-toolbar {
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  flex-wrap: wrap;
}
.search-wrap {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 200px;
  max-width: 400px;
}
.search-icon {
  position: absolute; left: 14px;
  width: 16px; height: 16px;
  color: #9ca3af; pointer-events: none;
}
.search-input {
  width: 100%;
  padding: 11px 40px 11px 42px;
  border: 1.5px solid var(--border-light);
  border-radius: 100px;
  font-size: 14px;
  font-family: inherit;
  color: #1f2937;
  background: #fff;
  outline: none;
  transition: all .2s;
}
.search-input:focus {
  border-color: #0A1628;
  box-shadow: 0 0 0 3px rgba(10,22,40,.08);
}
.search-input::placeholder { color: #9ca3af; }
.search-clear {
  position: absolute; right: 12px;
  background: none; border: none;
  color: #9ca3af; cursor: pointer; font-size: 14px;
}
.toolbar-right { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.category-pills { display: flex; gap: 6px; flex-wrap: wrap; }
.cat-pill {
  padding: 7px 15px;
  border-radius: 100px;
  border: 1.5px solid var(--border-light);
  background: #fff;
  font-size: 12px;
  font-weight: 700;
  color: #6b7280;
  cursor: pointer;
  transition: all .2s;
  white-space: nowrap;
}
.cat-pill:hover { border-color: #0A1628; color: #0A1628; }
.cat-pill--active { background: #0A1628; border-color: #0A1628; color: #ffffff; }

.view-toggle { display: flex; border: 1.5px solid var(--border-light); border-radius: 10px; overflow: hidden; }
.view-btn {
  width: 38px; height: 36px;
  display: flex; align-items: center; justify-content: center;
  background: #fff; border: none; cursor: pointer; color: #9ca3af; transition: all .2s;
}
.view-btn svg { width: 14px; height: 14px; }
.view-btn.active { background: #0A1628; color: #ffffff; }

/* ─── ACTIVE FILTERS ──────────────────────────────────────────────────────── */
.active-filters {
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  margin-bottom: 20px; font-size: 13px;
}
.active-filter-label { color: #6b7280; font-weight: 600; }
.active-filter-tag {
  display: flex; align-items: center; gap: 4px;
  background: #f0f4f8; border: 1px solid var(--border-light);
  padding: 4px 10px; border-radius: 100px;
  font-size: 12px; font-weight: 600; color: #0A1628;
}
.active-filter-tag button { background: none; border: none; cursor: pointer; color: #6b7280; font-size: 12px; }
.clear-all-btn { background: none; border: none; color: #1e3a8a; font-size: 12px; font-weight: 700; cursor: pointer; }

/* ─── ERROR ───────────────────────────────────────────────────────────────── */
.error-banner {
  display: flex; align-items: center; gap: 10px;
  background: #fef2f2; border: 1px solid #fecaca;
  border-radius: 12px; padding: 12px 16px;
  font-size: 13px; color: #991b1b; margin-bottom: 24px;
}

/* ─── GRIDS ───────────────────────────────────────────────────────────────── */
.events-grid--grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
.events-grid--list { display: flex; flex-direction: column; gap: 16px; }

@media (max-width: 1024px) {
  .events-grid--grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
  .events-grid--grid { grid-template-columns: 1fr; }
}

/* ─── SKELETON — white-friendly loading ─────────────────────────────────── */
.skeleton-card {
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--border-light);
  box-shadow: 0 2px 8px rgba(10,22,40,.05);
}
.skeleton-thumb {
  height: 220px;
  background: #e8edf4;
  animation: shimmer 1.5s infinite;
  background: linear-gradient(90deg, #e8edf4 25%, #f0f4f8 50%, #e8edf4 75%);
  background-size: 200% 100%;
}
.skeleton-body { padding: 16px; display: flex; flex-direction: column; gap: 10px; }
.skeleton-line {
  height: 11px; border-radius: 6px;
  background: linear-gradient(90deg, #e8edf4 25%, #f0f4f8 50%, #e8edf4 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }

/* ─── EMPTY STATE ─────────────────────────────────────────────────────────── */
.empty-state { text-align: center; padding: 80px 20px; }
.empty-state__icon { font-size: 56px; margin-bottom: 16px; }
.empty-state h3 { font-size: 22px; color: #0A1628; margin-bottom: 8px; }
.empty-state p { font-size: 15px; color: #6b7280; }

/* ─── PAGINATION ──────────────────────────────────────────────────────────── */
.pagination {
  display: flex; align-items: center; justify-content: center;
  gap: 8px; margin-top: 48px; flex-wrap: wrap;
}
.page-btn {
  padding: 9px 20px; border-radius: 100px;
  border: 1.5px solid var(--border-light);
  background: #fff; font-size: 13px; font-weight: 700;
  color: #6b7280; cursor: pointer; transition: all .2s;
}
.page-btn:disabled { opacity: .4; cursor: default; }
.page-btn:not(:disabled):hover { border-color: #0A1628; color: #0A1628; }
.page-numbers { display: flex; gap: 4px; }
.page-num {
  width: 38px; height: 38px; border-radius: 10px;
  border: 1.5px solid var(--border-light);
  background: #fff; font-size: 13px; font-weight: 700;
  color: #6b7280; cursor: pointer; transition: all .2s;
  display: flex; align-items: center; justify-content: center;
}
.page-num.active { background: #0A1628; border-color: #0A1628; color: #ffffff; }
.page-num:hover:not(.active) { border-color: #0A1628; color: #0A1628; }

/* ─── MODAL OVERLAY ──────────────────────────────────────────────────────── */
.modal-overlay {
  position: fixed; inset: 0; z-index: 1000;
  background: rgba(10,22,40,.8);
  backdrop-filter: blur(8px);
  display: flex; align-items: center; justify-content: center;
  padding: 16px;
}
.modal-fade-enter-active, .modal-fade-leave-active { transition: opacity .25s; }
.modal-fade-enter-from, .modal-fade-leave-to { opacity: 0; }

.event-modal {
  background: #fff;
  border-radius: 20px;
  width: 100%;
  max-width: 900px;
  max-height: 92vh;
  overflow-y: auto;
  position: relative;
  animation: slideUp .3s cubic-bezier(.4,0,.2,1);
  box-shadow: 0 24px 80px rgba(10,22,40,.3);
}
@keyframes slideUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }

.modal-close-btn {
  position: absolute; top: 16px; right: 16px; z-index: 10;
  width: 40px; height: 40px; border-radius: 50%;
  background: rgba(255,255,255,.9); border: none; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  color: #0A1628; box-shadow: 0 2px 8px rgba(0,0,0,.12); transition: all .2s;
}
.modal-close-btn:hover { background: #0A1628; color: #ffffff; }

/* ─── Modal Poster ─────────────────────────────────────────────────────── */
.event-modal__poster {
  position: relative;
  height: 320px;
  overflow: hidden;
  border-radius: 20px 20px 0 0;
  background: #0A1628;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 28px 32px;
}
.event-modal__poster-bg {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover; opacity: .3;
}
.event-modal__poster-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(140deg, rgba(10,22,40,.2) 0%, rgba(10,22,40,.85) 60%, rgba(10,22,40,.98) 100%);
}
.event-modal__poster-content { position: relative; z-index: 2; }

.modal-poster-badges { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
.modal-badge-category {
  background: rgba(201,168,76,.15);
  color: #C9A84C;
  border: 1px solid rgba(201,168,76,.35);
  font-size: 10px; font-weight: 800;
  padding: 4px 10px; border-radius: 100px;
  letter-spacing: .8px; text-transform: uppercase;
}
.modal-badge-featured { background: rgba(239,68,68,.85); color: #fff; font-size: 10px; font-weight: 700; padding: 4px 10px; border-radius: 100px; }
.modal-badge-online   { background: rgba(20,184,166,.85); color: #fff; font-size: 10px; font-weight: 700; padding: 4px 10px; border-radius: 100px; }

.modal-poster-title {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(22px, 4vw, 34px);
  font-weight: 800;
  color: #ffffff;
  line-height: 1.2;
  margin: 0 0 6px;
}
.modal-poster-subtitle {
  font-size: 12px; font-weight: 700;
  letter-spacing: 2px; text-transform: uppercase;
  color: #C9A84C; margin: 0;
}

/* ─── Modal Body ───────────────────────────────────────────────────────── */
.modal-body { padding: 32px; }
.modal-info-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-bottom: 24px;
}
.modal-info-item {
  display: flex; align-items: flex-start; gap: 10px;
  background: #f8fafc; border-radius: 12px; padding: 14px 16px;
}
.modal-info-icon {
  width: 18px; height: 18px; flex-shrink: 0; color: #0A1628; margin-top: 1px;
}
.modal-info-label { font-size: 10px; font-weight: 700; color: #9ca3af; letter-spacing: 1px; text-transform: uppercase; }
.modal-info-value { font-size: 14px; font-weight: 600; color: #0A1628; margin-top: 2px; }

.modal-section-title {
  font-size: 11px; font-weight: 800; letter-spacing: 2px;
  text-transform: uppercase; color: #9ca3af;
  margin: 0 0 12px; padding-bottom: 8px;
  border-bottom: 1px solid var(--border-light);
}
.modal-description {
  font-size: 15px; color: #374151; line-height: 1.75; margin: 0 0 24px;
}

.modal-speaker-card {
  display: flex; align-items: center; gap: 16px;
  background: #f8fafc; border-radius: 16px; padding: 16px 20px;
  margin-bottom: 24px;
}
.modal-speaker-img {
  width: 60px; height: 60px; border-radius: 50%; object-fit: cover;
  border: 3px solid #0A1628; flex-shrink: 0;
}
.modal-speaker-initials-circle {
  width: 60px; height: 60px; border-radius: 50%;
  background: #0A1628; color: #ffffff;
  display: flex; align-items: center; justify-content: center;
  font-size: 18px; font-weight: 700; flex-shrink: 0;
}
.modal-speaker-info { display: flex; flex-direction: column; gap: 2px; }
.modal-speaker-label { font-size: 10px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #9ca3af; }
.modal-speaker-name { font-size: 16px; font-weight: 700; color: #0A1628; }
.modal-speaker-verse { font-size: 13px; font-style: italic; color: #6b7280; }

/* RSVP form in modal */
.modal-rsvp-section { margin-top: 24px; }
.modal-rsvp-header {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 16px;
}
.modal-rsvp-title { font-size: 14px; font-weight: 700; color: #0A1628; }
.modal-rsvp-count { font-size: 12px; color: #6b7280; }

.capacity-bar-wrap { margin-bottom: 16px; }
.capacity-bar-bg { height: 6px; background: #e8edf4; border-radius: 3px; overflow: hidden; margin-bottom: 4px; }
.capacity-fill { height: 100%; background: #0A1628; border-radius: 3px; transition: width .8s ease; }
.capacity-label { font-size: 11px; color: #9ca3af; font-weight: 600; }

.rsvp-form { display: flex; flex-direction: column; gap: 12px; }
.rsvp-field { display: flex; flex-direction: column; gap: 4px; }
.rsvp-label { font-size: 12px; font-weight: 600; color: #374151; }
.rsvp-input {
  padding: 10px 14px;
  border: 1.5px solid var(--border-light);
  border-radius: 10px;
  font-size: 14px; font-family: inherit; color: #1f2937;
  outline: none; transition: border-color .2s;
  background: #fff;
}
.rsvp-input:focus { border-color: #0A1628; }
.rsvp-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.rsvp-submit-btn {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  padding: 14px; border-radius: 12px;
  background: #0A1628; color: #ffffff;
  border: none; font-size: 15px; font-weight: 700;
  cursor: pointer; transition: all .2s; margin-top: 4px;
}
.rsvp-submit-btn:hover:not(:disabled) { background: #1e3a8a; transform: translateY(-1px); }
.rsvp-submit-btn:disabled { opacity: .6; cursor: not-allowed; }

.rsvp-success {
  background: #f0fdf4; border: 1px solid #bbf7d0;
  border-radius: 14px; padding: 20px;
  text-align: center;
}
.rsvp-success__icon { font-size: 36px; margin-bottom: 8px; }
.rsvp-success h4 { font-size: 16px; font-weight: 700; color: #166534; margin: 0 0 6px; }
.rsvp-success p { font-size: 13px; color: #15803d; margin: 0; }

/* View Details link in modal */
.modal-view-link {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 13px 28px; border-radius: 12px;
  background: #0A1628; color: #ffffff;
  text-decoration: none; font-size: 14px; font-weight: 700;
  transition: all .2s; margin-top: 8px;
}
.modal-view-link:hover { background: #1e3a8a; transform: translateY(-1px); }

/* ─── RSVP PAGE (standalone) ───────────────────────────────────────────── */
.rsvp-close-btn {
  position: static; box-shadow: none;
  background: none; border: none; cursor: pointer; font-size: 18px; color: #6b7280;
  padding: 4px; transition: color .2s;
}
.rsvp-close-btn:hover { color: #0A1628; }

@media (max-width: 768px) {
  .featured-poster { min-height: 260px; padding: 24px 20px; }
  .featured-poster__title { font-size: 22px; }
  .modal-info-grid { grid-template-columns: 1fr; }
  .rsvp-row { grid-template-columns: 1fr; }
  .modal-body { padding: 20px; }
}
</style>
