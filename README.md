# GolaniSDA Church Website

Full-stack church website for **Golani Seventh-day Adventist Church**.

## Stack
- **Frontend**: Vue 3 + Vite + Tailwind CSS (Poppins UI, Cormorant Garamond headings)
- **Backend**: Django 4.2 + Django REST Framework + JWT Auth
- **Database**: SQLite (dev) / PostgreSQL (production)
- **Deployment**: Vercel (frontend) + Railway/Render (backend)

## Project Structure
```
golanisda/
├── golanisdas/        ← Vue 3 frontend (deploy to Vercel)
└── golanisda_backend/ ← Django backend (deploy to Railway/Render)
```

## Local Development

### Backend
```bash
cd golanisda_backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env      # edit SECRET_KEY and other values
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
Backend runs at: http://127.0.0.1:8000
Admin panel: http://127.0.0.1:8000/admin
API docs: http://127.0.0.1:8000/api/docs/

### Frontend
```bash
cd golanisdas
npm install
cp .env.example .env   # VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
npm run dev
```
Frontend runs at: http://localhost:5173

## Deployment

### Frontend → Vercel
1. Push `golanisdas/` to GitHub
2. Import repo in Vercel, set root to `golanisdas/`
3. Set env var: `VITE_API_BASE_URL=https://your-backend.railway.app/api/v1`

### Backend → Railway / Render
1. Push `golanisda_backend/` to GitHub
2. Set environment variables from `.env.example`
3. Start command: `gunicorn golanisda_backend.wsgi:application`

## Admin
After creating a superuser, visit `/admin/dashboard` in the frontend or `/admin/` in Django.
When an admin adds sermons, events, gallery photos, or announcements via the admin panel,
they appear live on the website immediately.

## Features
- 🏠 Homepage with hero slider, events, sermons, announcements
- 📅 Events with RSVP
- 🎙️ Sermons with audio player and media upload
- 🖼️ Photo gallery with albums
- 📢 Announcements with PDF support
- 👑 Leadership directory
- 💰 Donations
- 📞 Contact form
- 👤 User auth (register/login/profile)
- 🔐 Admin panel for content management
