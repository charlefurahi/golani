<template>
  <div
    class="event-card group"
    :style="cardStyle"
    role="article"
    :aria-label="event.title"
  >
    <!-- ── Top: Category + Featured badges ─────────────────────────────── -->
    <div class="ec-badges">
      <span
        v-if="categoryName"
        class="ec-badge-cat"
        :style="{ background: categoryColor, color: '#fff' }"
      >
        {{ categoryName }}
      </span>
      <span v-if="event.is_featured" class="ec-badge-featured">⭐ Featured</span>
      <span v-if="event.is_online" class="ec-badge-online">🌐 Online</span>
    </div>

    <!-- ── Poster image area ────────────────────────────────────────────── -->
    <div class="ec-poster">
      <!-- Event banner / thumbnail from admin -->
      <img
        v-if="bannerUrl && !bannerFailed"
        :src="bannerUrl"
        :alt="event.title"
        class="ec-poster__img"
        @error="bannerFailed = true"
      />
      <!-- Poster-style gradient placeholder when no image -->
      <div v-else class="ec-poster__placeholder" :style="{ background: placeholderGradient }">
        <span class="ec-poster__emoji">✝</span>
      </div>

      <!-- Speaker image — bottom left circle, from admin -->
      <div v-if="speakerImageUrl && !speakerFailed" class="ec-speaker-bubble">
        <img
          :src="speakerImageUrl"
          :alt="event.speaker_name"
          class="ec-speaker-bubble__img"
          @error="speakerFailed = true"
        />
      </div>

      <!-- Date chip — bottom right -->
      <div class="ec-date-chip" :style="{ borderColor: accentColor }">
        <strong class="ec-date-chip__day" :style="{ color: accentColor }">{{ day }}</strong>
        <span class="ec-date-chip__month">{{ month }}</span>
      </div>
    </div>

    <!-- ── Body ─────────────────────────────────────────────────────────── -->
    <div class="ec-body">

      <!-- Subtitle / event type (e.g. "Ibada ya Maombi") -->
      <p v-if="event.subtitle" class="ec-subtitle" :style="{ color: accentColor }">
        {{ event.subtitle }}
      </p>

      <!-- Title -->
      <h3 class="ec-title">{{ event.title }}</h3>

      <!-- Bible verse -->
      <p v-if="event.bible_verse" class="ec-verse">
        <span class="ec-verse__icon">📖</span> {{ event.bible_verse }}
      </p>

      <!-- Speaker -->
      <div v-if="event.speaker_name" class="ec-speaker">
        <span class="ec-speaker__label">🎤</span>
        <div>
          <span class="ec-speaker__name">{{ event.speaker_name }}</span>
          <span v-if="event.speaker_title" class="ec-speaker__title"> · {{ event.speaker_title }}</span>
        </div>
      </div>

      <!-- Time + Location row -->
      <div class="ec-meta">
        <span class="ec-meta__item">
          <svg class="ec-meta__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
          </svg>
          {{ eventTime }}
        </span>
        <span v-if="event.location || event.is_online" class="ec-meta__item">
          <svg class="ec-meta__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          {{ event.is_online ? 'Online' : event.location }}
        </span>
      </div>

      <!-- Short description -->
      <p v-if="event.short_description || event.description" class="ec-desc">
        {{ event.short_description || event.description }}
      </p>

      <!-- Footer -->
      <div class="ec-footer">
        <!-- Capacity bar -->
        <div v-if="event.max_attendees" class="ec-capacity">
          <div class="ec-capacity__bar">
            <div
              class="ec-capacity__fill"
              :style="{ width: capacityPct + '%', background: accentColor }"
            ></div>
          </div>
          <span class="ec-capacity__label">{{ event.rsvp_count ?? 0 }} / {{ event.max_attendees }}</span>
        </div>
        <div v-else class="ec-capacity__label">{{ event.rsvp_count ?? 0 }} registered</div>

        <!-- RSVP button -->
        <RouterLink
          :to="`/events/${event.id}`"
          class="ec-rsvp-btn"
          :style="{ background: accentColor, color: isDarkAccent ? '#fff' : '#0A1628' }"
          @click.stop
        >
          RSVP
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { CATEGORY_COLORS } from '@/data/index.js'

const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api/v1', '') || 'http://127.0.0.1:8000'

const props = defineProps({
  event: { type: Object, required: true }
})

const bannerFailed  = ref(false)
const speakerFailed = ref(false)

// ── Image resolvers ─────────────────────────────────────────────────────────
function resolveUrl(src) {
  if (!src) return null
  if (src.startsWith('http')) return src
  return BASE_URL + src
}

const bannerUrl = computed(() => {
  if (bannerFailed.value) return null
  return resolveUrl(
    props.event.thumbnail_url ||
    props.event.banner_url    ||
    props.event.thumbnail     ||
    props.event.banner        ||
    props.event.image         ||
    null
  )
})

const speakerImageUrl = computed(() => {
  if (speakerFailed.value) return null
  return resolveUrl(
    props.event.speaker_image_url ||
    props.event.speaker_image     ||
    null
  )
})

// ── Category ────────────────────────────────────────────────────────────────
const categoryName = computed(() => {
  if (!props.event.category) return ''
  return typeof props.event.category === 'object'
    ? props.event.category.name
    : props.event.category
})

const categoryColor = computed(() => {
  if (typeof props.event.category === 'object' && props.event.category?.color)
    return props.event.category.color
  return CATEGORY_COLORS[categoryName.value] || '#1f3c5a'
})

// ── Theme / accent color ─────────────────────────────────────────────────────
// Priority: admin-set theme_color → category color → default blue
const accentColor = computed(() =>
  props.event.theme_color || categoryColor.value || '#C9A84C'
)

// Determine if we should use white text on the RSVP btn
const isDarkAccent = computed(() => {
  const c = accentColor.value.replace('#', '')
  const r = parseInt(c.slice(0,2),16)
  const g = parseInt(c.slice(2,4),16)
  const b = parseInt(c.slice(4,6),16)
  // luminance formula
  return (0.299*r + 0.587*g + 0.114*b) < 140
})

const placeholderGradient = computed(() => {
  const base  = props.event.theme_color || '#1f3c5a'
  const light = props.event.theme_color ? base + 'cc' : '#2d5a8e'
  return `linear-gradient(135deg, ${base} 0%, ${light} 100%)`
})

const cardStyle = computed(() => ({
  '--ec-accent': accentColor.value,
}))

// ── Date helpers ────────────────────────────────────────────────────────────
const dateObj = computed(() => {
  const d = props.event.start_date || props.event.date
  return d ? new Date(d) : null
})

const day   = computed(() => dateObj.value ? dateObj.value.getDate() : '--')
const month = computed(() => dateObj.value
  ? dateObj.value.toLocaleString('en', { month: 'short' }).toUpperCase()
  : '---'
)

const eventTime = computed(() => {
  if (props.event.time) return props.event.time
  if (!dateObj.value) return ''
  return dateObj.value.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })
})

// ── Capacity ─────────────────────────────────────────────────────────────────
const capacityPct = computed(() => {
  const reg = props.event.rsvp_count ?? 0
  const cap = props.event.max_attendees || 1
  return Math.min((reg / cap) * 100, 100)
})
</script>

<style>
/* ── Card shell — NOT scoped so .dark on <html> cascade works ───────────── */
.event-card {
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
  background: #fff;
  border: 1px solid rgba(226,232,240,0.8);
  box-shadow: 0 2px 16px rgba(10,22,40,0.07);
  transition: box-shadow 0.3s, transform 0.3s;
  cursor: pointer;
  position: relative;
}
.dark .event-card {
  background: #0d1f3c;
  border-color: rgba(255,255,255,0.07);
}
.event-card:hover {
  box-shadow: 0 14px 44px rgba(10,22,40,0.15);
  transform: translateY(-4px);
}

/* ── Badges ─────────────────────────────────────────────────────────────── */
.ec-badges {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 10;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.ec-badge-cat,
.ec-badge-featured,
.ec-badge-online {
  display: inline-block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.5px;
  padding: 3px 10px;
  border-radius: 100px;
  text-transform: uppercase;
  backdrop-filter: blur(4px);
}
.ec-badge-featured {
  background: linear-gradient(135deg, #C9A84C, #E8C97A);
  color: #0A1628;
}
.ec-badge-online {
  background: rgba(20,184,166,0.9);
  color: #fff;
}

/* ── Poster image area ──────────────────────────────────────────────────── */
.ec-poster {
  position: relative;
  height: 200px;
  flex-shrink: 0;
  overflow: hidden;
  background: #1f3c5a;
}
.ec-poster__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.event-card:hover .ec-poster__img {
  transform: scale(1.05);
}
.ec-poster__placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ec-poster__emoji {
  font-size: 56px;
  opacity: 0.15;
  color: #fff;
}

/* ── Speaker bubble ──────────────────────────────────────────────────────── */
.ec-speaker-bubble {
  position: absolute;
  bottom: -20px;
  left: 16px;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 3px solid var(--ec-accent, #C9A84C);
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0,0,0,0.3);
  background: #0A1628;
  z-index: 5;
}
.ec-speaker-bubble__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ── Date chip ───────────────────────────────────────────────────────────── */
.ec-date-chip {
  position: absolute;
  bottom: 10px;
  right: 12px;
  background: rgba(255,255,255,0.95);
  border-radius: 12px;
  padding: 6px 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  border-left: 3px solid transparent;
}
.dark .ec-date-chip {
  background: rgba(13,31,60,0.95);
}
.ec-date-chip__day {
  display: block;
  font-size: 22px;
  font-weight: 900;
  line-height: 1;
  font-family: 'Cinzel', serif;
}
.ec-date-chip__month {
  display: block;
  font-size: 10px;
  font-weight: 700;
  color: #718096;
  letter-spacing: 1px;
  margin-top: 2px;
}
.dark .ec-date-chip__month {
  color: #a0aec0;
}

/* ── Body ───────────────────────────────────────────────────────────────── */
.ec-body {
  padding: 28px 16px 16px; /* extra top to clear speaker bubble */
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.ec-subtitle {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin: 0;
}

.ec-title {
  font-family: 'Cinzel', serif;
  font-size: clamp(15px, 2vw, 17px);
  font-weight: 700;
  color: #0A1628;
  margin: 0;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.2s;
}
.dark .ec-title { color: #f0f4ff; }
.event-card:hover .ec-title { color: var(--ec-accent, #C9A84C); }

.ec-verse {
  font-size: 11px;
  font-style: italic;
  color: #718096;
  margin: 0;
  line-height: 1.5;
}
.dark .ec-verse { color: #9baac0; }
.ec-verse__icon { font-style: normal; }

.ec-speaker {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 12px;
}
.ec-speaker__name {
  font-weight: 700;
  color: #2d3748;
}
.dark .ec-speaker__name { color: #e2e8f0; }
.ec-speaker__title {
  color: #a0aec0;
  font-weight: 400;
}

.ec-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 11px;
  color: #718096;
}
.dark .ec-meta { color: #9baac0; }
.ec-meta__item {
  display: flex;
  align-items: center;
  gap: 4px;
}
.ec-meta__icon {
  width: 12px;
  height: 12px;
  flex-shrink: 0;
}

.ec-desc {
  font-size: 12px;
  color: #718096;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0;
}
.dark .ec-desc { color: #9baac0; }

/* ── Footer ─────────────────────────────────────────────────────────────── */
.ec-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid #e2e8f0;
}
.dark .ec-footer { border-color: rgba(255,255,255,0.07); }

.ec-capacity {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
}
.ec-capacity__bar {
  height: 4px;
  background: #e2e8f0;
  border-radius: 2px;
  overflow: hidden;
}
.dark .ec-capacity__bar { background: rgba(255,255,255,0.1); }
.ec-capacity__fill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.8s ease;
}
.ec-capacity__label {
  font-size: 10px;
  color: #a0aec0;
  font-weight: 600;
}

.ec-rsvp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 18px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.5px;
  text-decoration: none;
  transition: all 0.2s;
  white-space: nowrap;
  flex-shrink: 0;
}
.ec-rsvp-btn:hover {
  opacity: 0.88;
  transform: translateY(-1px);
}

/* ── List mode ──────────────────────────────────────────────────────────── */
.card-list-mode {
  flex-direction: row !important;
}
.card-list-mode .ec-poster {
  width: 220px !important;
  height: auto !important;
  flex-shrink: 0;
}
.card-list-mode .ec-body {
  flex: 1;
}
@media (max-width: 640px) {
  .card-list-mode { flex-direction: column !important; }
  .card-list-mode .ec-poster { width: 100% !important; height: 200px !important; }
}
</style>