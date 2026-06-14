<template>
  <section class="relative h-screen min-h-[600px] max-h-screen overflow-hidden" style="display:block;margin:0;padding:0;">

    <!-- ── Slides ──────────────────────────────────────────────────── -->
    <div
      v-for="(slide, index) in slides"
      :key="index"
      :class="['hero-slide', index === current ? 'active' : 'inactive']"
    >
      <!-- Gallery photo background -->
      <div
        v-if="slide.photo"
        class="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[8000ms] ease-out"
        :style="{
          backgroundImage: `url(${slide.photo})`,
          transform: index === current ? 'scale(1.06)' : 'scale(1)'
        }"
      ></div>
      <!-- Fallback gradient -->
      <div
        v-else
        class="absolute inset-0"
        :style="{ background: slide.gradient }"
      ></div>

      <!-- Dark overlay -->
      <div class="absolute inset-0" style="background: linear-gradient(135deg, rgba(13,33,55,0.82) 0%, rgba(13,33,55,0.55) 50%, rgba(13,33,55,0.75) 100%)"></div>
      <!-- Grid pattern -->
      <div class="absolute inset-0 bg-hero-pattern opacity-10 pointer-events-none"></div>
      <!-- Bottom vignette -->
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0d2137]/90 pointer-events-none"></div>
    </div>

    <!-- ── Decorative rings ─────────────────────────────────────────── -->
    <div class="absolute top-1/2 right-[15%] -translate-y-1/2 w-[420px] h-[420px] rounded-full border border-white/5 hidden lg:block" style="animation:float 10s ease-in-out infinite"></div>
    <div class="absolute top-1/2 right-[15%] -translate-y-1/2 w-[300px] h-[300px] rounded-full border hidden lg:block" style="border-color:rgba(59,130,246,0.08);animation:float 8s ease-in-out infinite reverse"></div>

    <!-- ── Slide content ────────────────────────────────────────────── -->
    <div class="relative z-10 h-full flex items-center">
      <div class="container-custom w-full">
        <Transition name="fade-up" mode="out-in">
          <div :key="current" class="max-w-3xl">
            <p class="hero__tag">{{ slides[current].tag }}</p>
            <h1 class="hero__title">
              <span v-if="titleParts(slides[current].title).prefix" class="hero__title-white">
                {{ titleParts(slides[current].title).prefix }}
              </span>
              <span v-if="titleParts(slides[current].title).prefix" class="hero__title-space"> </span>
              <span class="hero__title-accent">{{ titleParts(slides[current].title).accent }}</span>
            </h1>
            <p class="hero__subtitle">{{ slides[current].subtitle }}</p>
            <div class="hero__btns">
              <RouterLink to="/sermons" class="hero__btn hero__btn--primary">Sermons →</RouterLink>
              <RouterLink to="/events" class="hero__btn hero__btn--outline">Join Us This Sabbath</RouterLink>
              <RouterLink to="/give" class="hero__btn hero__btn--ghost">Give / Donate</RouterLink>
            </div>
          </div>
        </Transition>
      </div>
    </div>

    <!-- ── Slide indicators ─────────────────────────────────────────── -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
      <button
        v-for="(_, i) in slides" :key="i"
        @click="goTo(i)"
        :aria-label="`Slide ${i + 1}`"
        :class="[
          'rounded-full transition-all duration-300',
          i === current ? 'w-8 h-2 bg-white' : 'w-2 h-2 bg-white/30 hover:bg-white/60'
        ]"
      ></button>
    </div>

    <!-- ── Arrow controls ───────────────────────────────────────────── -->
    <button @click="prev" class="hero__arrow hero__arrow--left">‹</button>
    <button @click="next" class="hero__arrow hero__arrow--right">›</button>

    <!-- ── Scroll indicator ─────────────────────────────────────────── -->
    <div class="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-center gap-2">
      <span class="text-[10px] text-white/40 tracking-widest uppercase">Scroll</span>
      <div class="w-px h-10 bg-gradient-to-b from-white/30 to-transparent"></div>
    </div>

    <!-- ── Social handle strip ──────────────────────────────────────── -->
    <div class="absolute bottom-8 left-4 z-10 hidden md:flex items-center gap-2">
      <div class="w-px h-6 bg-white/30"></div>
      <span class="text-[11px] text-white/50 tracking-widest">@GolaniAdventistChurch</span>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import galleryService from '@/services/galleryService'
import { resolveMedia } from '@/services/api.js'

// ── Static slide text content ──────────────────────────────────────────
const slideContent = [
  {
    tag:      'Golani Seventh-day Adventist Church',
    title:    'Faith Hope Love',
    subtitle: 'Rooted in the Word of God, driven by purpose, united in Christ. Join us every Sabbath as we sing, grow, and serve together.',
    gradient: 'linear-gradient(135deg, #0d2137 0%, #1e3f60 55%, #0d2137 100%)',
  },
  {
    tag:      'Sabbath Worship Service',
    title:    'Come and Worship God',
    subtitle: 'Experience the presence of God in our Sabbath services — solid teaching, powerful praise, and genuine community.',
    gradient: 'linear-gradient(135deg, #0a1a2e 0%, #1a4070 55%, #0a1a2e 100%)',
  },
  {
    tag:      'Serving Our Community',
    title:    'Faith in Action',
    subtitle: 'We believe true Christianity extends beyond the church walls. Join us as we serve our neighbours and share the Good News.',
    gradient: 'linear-gradient(135deg, #06111f 0%, #1e3f60 45%, #0d2137 100%)',
  },
]

const slides = ref(slideContent.map(s => ({ ...s, photo: null })))
const current = ref(0)
let timer = null

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function resolvePhotoUrl(photo) {
  if (!photo) return null
  if (photo.image_url) return photo.image_url
  if (photo.image) return resolveMedia(photo.image)
  if (photo.url) return photo.url
  return null
}

async function loadGalleryPhotos() {
  try {
    const res = await galleryService.getPhotos({ page_size: 20 })
    const list = res?.results ?? res
    if (!Array.isArray(list) || list.length === 0) return
    const withUrls = list.map(p => resolvePhotoUrl(p)).filter(Boolean)
    if (withUrls.length === 0) return
    const shuffled = shuffle(withUrls)
    slides.value = slides.value.map((slide, i) => ({
      ...slide,
      photo: shuffled[i % shuffled.length] ?? null,
    }))
  } catch (e) {
    console.warn('Hero gallery fetch failed:', e?.message || e)
  }
}

// ── Title split: last word becomes accent, space preserved ────────────
function titleParts(title) {
  const words = title.trim().split(/\s+/)
  const accent = words.pop()
  return { prefix: words.join(' '), accent }
}

function goTo(i)  { current.value = i; resetTimer() }
function next()   { current.value = (current.value + 1) % slides.value.length; resetTimer() }
function prev()   { current.value = (current.value - 1 + slides.value.length) % slides.value.length; resetTimer() }
function startTimer() { timer = setInterval(next, 6000) }
function resetTimer() { clearInterval(timer); startTimer() }

onMounted(() => {
  startTimer()
  loadGalleryPhotos()
})
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
/* ── Tag ─────────────────────────────────────────────────────────────── */
.hero__tag {
  display: inline-block;
  font-family: 'Poppins', system-ui, sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: rgba(255,255,255,0.7);
  margin-bottom: 18px;
  font-style: italic;
}

/* ── Title ───────────────────────────────────────────────────────────── */
.hero__title {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(40px, 7vw, 76px);
  font-weight: 900;
  line-height: 1.05;
  margin-bottom: 24px;
  text-shadow: 0 2px 16px rgba(0,0,0,0.6);
  word-spacing: 0.12em;
}
/* ALL title text is pure white — no light blue */
.hero__title-white  { color: #ffffff; }
.hero__title-space  { display: inline; }
/* Accent word: bright white with subtle glow — not blue */
.hero__title-accent {
  color: #ffffff;
  display: inline;
  text-shadow: 0 0 40px rgba(255,255,255,0.35), 0 2px 16px rgba(0,0,0,0.6);
}

/* ── Subtitle ─────────────────────────────────────────────────────────── */
.hero__subtitle {
  font-family: 'Poppins', system-ui, sans-serif;
  font-size: 16px;
  color: rgba(255,255,255,0.72);
  line-height: 1.8;
  max-width: 540px;
  margin-bottom: 40px;
  text-shadow: 0 1px 6px rgba(0,0,0,0.5);
}

/* ── Buttons ──────────────────────────────────────────────────────────── */
.hero__btns {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
}
.hero__btn {
  font-family: 'Poppins', system-ui, sans-serif;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 28px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-decoration: none;
  transition: all 0.25s;
  cursor: pointer;
  border: 2px solid transparent;
}
.hero__btn--primary {
  background: rgba(255,255,255,0.15);
  color: #fff;
  border-color: rgba(255,255,255,0.5);
  backdrop-filter: blur(6px);
}
.hero__btn--primary:hover {
  background: rgba(255,255,255,0.25);
  border-color: #fff;
  transform: translateY(-2px);
}
.hero__btn--outline {
  background: transparent;
  color: #fff;
  border-color: rgba(255,255,255,0.4);
}
.hero__btn--outline:hover {
  background: rgba(255,255,255,0.1);
  border-color: #fff;
}
.hero__btn--ghost {
  background: transparent;
  color: rgba(255,255,255,0.65);
  border-color: rgba(255,255,255,0.15);
}
.hero__btn--ghost:hover {
  color: #fff;
  border-color: rgba(255,255,255,0.4);
}

/* ── Arrow controls ──────────────────────────────────────────────────── */
.hero__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(0,0,0,0.25);
  border: 1px solid rgba(255,255,255,0.2);
  color: #fff;
  font-size: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
  backdrop-filter: blur(4px);
}
.hero__arrow:hover {
  background: rgba(0,0,0,0.45);
  border-color: rgba(255,255,255,0.5);
}
.hero__arrow--left  { left:  16px; }
.hero__arrow--right { right: 16px; }

/* ── Slide positioning ───────────────────────────────────────────────── */
.hero-slide {
  position: absolute !important;
  inset: 0 !important;
  margin: 0 !important;
  overflow: hidden;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-15px); }
}

@media (max-width: 480px) {
  .hero__btns { gap: 8px; }
  .hero__btn {
    padding: 11px 18px;
    font-size: 13px;
    flex: 1 1 calc(50% - 8px);
    min-width: 0;
    text-align: center;
    justify-content: center;
  }
  .hero__btn--ghost { flex: 1 1 100%; }
}
</style>
