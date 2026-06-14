<template>
  <footer class="af">

    <!-- ══ MAIN BODY ═══════════════════════════════════════════════════ -->
    <div class="container-custom af__body">
      <div class="af__grid">

        <!-- ── Brand ─────────────────────────────────────────────────── -->
        <div class="af__brand lg:col-span-1">
          <div class="af__logo">
            <div class="af__logo-icon">
              <img src="@/assets/logos/logo.png" alt="GolaniSDA" class="w-10 h-10 object-contain" />
            </div>
            <div>
              <p class="af__logo-name">Golani SDA Church</p>
              <p class="af__logo-tagline">House of Faith</p>
            </div>
          </div>

          <p class="af__desc">
            "Fundisheni mataifa yote... hata mwisho wa dunia." — Mathayo 28:19
          </p>

          <!-- Social icons -->
          <div class="af__socials">
            <a href="https://facebook.com/Golaniadventistchurch" target="_blank" aria-label="Facebook" class="af__social af__social--fb">
              <img :src="facebookIcon" alt="" class="af__social-img" @error="(e)=>e.target.style.display='none'" />
            </a>
            <a href="https://instagram.com/Golaniadventistchurch" target="_blank" aria-label="Instagram" class="af__social af__social--ig">
              <img :src="instagramIcon" alt="" class="af__social-img" @error="(e)=>e.target.style.display='none'" />
            </a>
            <a href="https://youtube.com/@Golaniadventistchurch" target="_blank" aria-label="YouTube" class="af__social af__social--yt">
              <img :src="youtubeIcon" alt="" class="af__social-img" @error="(e)=>e.target.style.display='none'" />
            </a>
            <a href="https://wa.me/255700000000" target="_blank" aria-label="WhatsApp" class="af__social af__social--wa">
              <svg viewBox="0 0 24 24" fill="currentColor" class="af__social-svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.858L0 24l6.335-1.51A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.369l-.36-.214-3.76.896.957-3.654-.234-.375A9.818 9.818 0 1121.818 12 9.83 9.83 0 0112 21.818z"/>
              </svg>
            </a>
            <a href="https://tiktok.com/@Golaniadventistchurch" target="_blank" aria-label="TikTok" class="af__social af__social--tt">
              <svg viewBox="0 0 24 24" fill="currentColor" class="af__social-svg">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.83a8.16 8.16 0 004.77 1.52V6.9a4.85 4.85 0 01-1-.21z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- ── Quick Links ─────────────────────────────────────────── -->
        <div>
          <h4 class="af__heading">Quick Links</h4>
          <ul class="af__links">
            <li v-for="link in quickLinks" :key="link.to">
              <RouterLink :to="link.to" class="af__link">
                <span class="af__arrow">›</span>{{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- ── Service Times ───────────────────────────────────────── -->
        <div>
          <h4 class="af__heading">Service Times</h4>
          <ul class="af__services">
            <li v-for="svc in services" :key="svc.name">
              <p class="af__svc-name">{{ svc.name }}</p>
              <p class="af__svc-time">{{ svc.time }}</p>
            </li>
          </ul>
          <div class="af__location">
            <p class="af__location-label">📍 Location</p>
            <p class="af__location-name">Golani, Near Mama Eliza Shopping Centre</p>
            <p class="af__location-country">Tanzania</p>
          </div>
        </div>

        <!-- ── Contact / Newsletter ────────────────────────────────── -->
        <div>
          <h4 class="af__heading">Stay Connected</h4>
          <div class="af__contacts">
            <p>📞 +255 755 794 664</p>
            <p>✉️ info@golanisda.org</p>
          </div>
          <p class="af__newsletter-note">Subscribe to our newsletter for weekly updates.</p>
          <form @submit.prevent="subscribe" class="af__form">
            <input v-model="email" type="email" placeholder="Your email" required class="af__input" />
            <button type="submit" class="af__submit">→</button>
          </form>
          <p v-if="subscribed" class="af__success">✓ Thank you for subscribing!</p>
        </div>
      </div>
    </div>

    <!-- ══ BOTTOM BAR ══════════════════════════════════════════════════ -->
    <div class="af__bottom">
      <div class="container-custom af__bottom-inner">
        <p class="af__copy">© {{ new Date().getFullYear() }} GolaniSDA Church. All rights reserved.</p>
        <div class="af__handle">
          <span>@Golaniadventistchurch</span>
        </div>
        <p class="af__affil">
          Affiliated with the
          <a href="https://adventist.org" target="_blank" class="af__affil-link">Seventh-day Adventist Church</a>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

// ── Image imports ──────────────────────────────────────────────────────────
import facebookIcon  from '@/assets/icons/facebook.png'
import instagramIcon from '@/assets/icons/instagram.png'
import youtubeIcon   from '@/assets/icons/youtube.png'

const email      = ref('')
const subscribed = ref(false)

function subscribe() {
  if (email.value) {
    subscribed.value = true
    email.value = ''
    setTimeout(() => { subscribed.value = false }, 5000)
  }
}

const quickLinks = [
  { to: '/',            label: 'Home' },
  { to: '/about',       label: 'About Us' },
  { to: '/leadership',  label: 'Leadership' },
  { to: '/sermons',     label: 'Sermons' },
  { to: '/events',      label: 'Events' },
  { to: '/gallery',     label: 'Gallery' },
  { to: '/give',        label: 'Give / Donate' },
  { to: '/contact',     label: 'Contact' },
  { to: '/auth/login',  label: 'Member Login' },
]

const services = [
  { name: 'Sabbath School',  time: 'Saturday · 9:00 AM' },
  { name: 'Divine Worship',  time: 'Saturday · 11:00 AM' },
  { name: 'Adventist Youth', time: 'Saturday · 4:30 PM' },
  { name: 'Prayer Meeting',  time: 'Wednesday · 6:00 PM' },
]
</script>

<style scoped>
.af {
  --blue:   #0d2137;
  --blue2:  #1a3a5c;
  --yellow: #f4d03f;
  --gray:   #8faabf;
  --white:  #ffffff;
  --border: rgba(244,208,63,0.12);
  background: var(--blue);
  color: var(--gray);
}

.af__body { padding: 64px 0 48px; }

.af__grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
  gap: 40px;
}
@media (max-width: 1024px) { .af__grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px)  { .af__grid { grid-template-columns: 1fr; gap: 32px; } .af__body { padding: 40px 0 24px; } }

/* Brand */
.af__logo { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
.af__logo-icon { width: 48px; height: 48px; border: 1.5px solid var(--yellow); border-radius: 12px; background: var(--blue2); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.af__logo-icon svg { width: 30px; height: 30px; }
.af__logo-name { font-size: 18px; font-weight: 800; color: var(--white); }
.af__logo-tagline { font-size: 10px; color: var(--yellow); letter-spacing: 1px; margin-top: 2px; }
.af__desc { font-size: 13px; line-height: 1.7; color: var(--gray); margin-bottom: 22px; font-style: italic; }

/* Socials */
.af__socials { display: flex; gap: 8px; flex-wrap: wrap; }
.af__social {
  width: 38px; height: 38px;
  border-radius: 10px;
  background: var(--blue2);
  border: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  transition: transform 0.2s, background 0.2s;
  text-decoration: none;
  overflow: hidden;
}
.af__social:hover { transform: translateY(-3px); }
.af__social--fb:hover { background: #1877f2; border-color: #1877f2; }
.af__social--ig:hover { background: linear-gradient(135deg,#f09433,#dc2743,#bc1888); border-color: transparent; }
.af__social--yt:hover { background: #ff0000; border-color: #ff0000; }
.af__social--wa:hover { background: #25d366; border-color: #25d366; }
.af__social--tt:hover { background: #010101; border-color: #69c9d0; }
.af__social-img { width: 20px; height: 20px; object-fit: contain; filter: brightness(0) invert(1); }
.af__social-svg { width: 17px; height: 17px; color: var(--gray); }
.af__social:hover .af__social-svg { color: var(--white); }

/* Headings */
.af__heading { font-size: 12px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; color: var(--white); margin-bottom: 18px; padding-bottom: 10px; border-bottom: 1px solid var(--border); }

/* Links */
.af__links { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
.af__link { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--gray); text-decoration: none; transition: color 0.2s; }
.af__link:hover { color: var(--yellow); }
.af__arrow { color: var(--yellow); font-size: 16px; }

/* Services */
.af__services { list-style: none; padding: 0; margin: 0 0 18px; display: flex; flex-direction: column; gap: 12px; }
.af__svc-name { font-size: 13px; font-weight: 600; color: var(--yellow); }
.af__svc-time { font-size: 12px; color: var(--gray); }
.af__location { background: var(--blue2); border: 1px solid var(--border); border-radius: 10px; padding: 12px 14px; }
.af__location-label { font-size: 11px; color: var(--gray); margin-bottom: 4px; }
.af__location-name { font-size: 13px; font-weight: 600; color: var(--white); }
.af__location-country { font-size: 12px; color: var(--gray); }

/* Newsletter */
.af__contacts { display: flex; flex-direction: column; gap: 5px; margin-bottom: 14px; font-size: 13px; }
.af__newsletter-note { font-size: 13px; color: var(--gray); margin-bottom: 12px; line-height: 1.5; }
.af__form { display: flex; gap: 8px; margin-bottom: 8px; }
.af__input { flex: 1; padding: 10px 14px; background: var(--blue2); border: 1px solid var(--border); border-radius: 10px; color: var(--white); font-size: 13px; outline: none; transition: border-color 0.2s; }
.af__input::placeholder { color: var(--gray); }
.af__input:focus { border-color: var(--yellow); }
.af__submit { width: 42px; height: 42px; background: var(--yellow); color: #0d2137; border: none; border-radius: 10px; font-size: 18px; font-weight: 800; cursor: pointer; transition: background 0.2s; flex-shrink: 0; }
.af__submit:hover { background: #ffe066; }
.af__success { font-size: 12px; color: #4ade80; font-weight: 600; }

/* Bottom bar */
.af__bottom { background: #040e1a; border-top: 2px solid var(--yellow); }
.af__bottom-inner { padding: 14px 0; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; }
.af__copy { font-size: 12px; color: var(--gray); margin: 0; }
.af__handle { font-size: 13px; font-weight: 700; color: var(--yellow); }
.af__affil { font-size: 12px; color: var(--gray); margin: 0; }
.af__affil-link { color: var(--yellow); text-decoration: none; font-weight: 600; }
.af__affil-link:hover { text-decoration: underline; }
@media (max-width: 640px) { .af__bottom-inner { flex-direction: column; align-items: center; text-align: center; } }
</style>