# Bluehill International School Website + Admin CMS

Dynamic full-stack school website with a role-based admin panel.

## Stack
- Frontend: React (Vite), Tailwind CSS, GSAP, Framer Motion, React Router, Axios
- Backend: Node.js, Express.js, MySQL, JWT auth, MVC structure

## Features Implemented
- Public pages: Home, About, Programs, Program Detail, Blogs, Blog Detail, Events, Gallery, Faculty, Notices, Admissions, Contact
- Admin CMS: login, dashboard, CRUD management for Programs, Blogs, Events, Gallery, Faculty, Testimonials, Notices, Inquiries, Admissions
- Homepage CMS settings: editable hero/about/CTA content and hero image upload
- Dynamic modules backed by MySQL tables
- Responsive UI (public + admin)
- SEO-ready pages (meta tags per page)
- GSAP animations: hero reveal, scroll reveal, timeline animation, counters, navbar hide/show
- Performance-focused setup: route-level code splitting, manual chunks, lazy-loaded images

## Project Structure
```text
School/
├─ client/
│  ├─ public/
│  │  ├─ robots.txt
│  │  └─ sitemap.xml
│  ├─ src/
│  │  ├─ api/
│  │  │  ├─ adminApi.js
│  │  │  ├─ client.js
│  │  │  └─ publicApi.js
│  │  ├─ components/
│  │  │  ├─ admin/ProtectedRoute.jsx
│  │  │  ├─ layout/Footer.jsx
│  │  │  ├─ layout/Navbar.jsx
│  │  │  ├─ layout/PageHero.jsx
│  │  │  └─ Seo.jsx
│  │  ├─ config/
│  │  │  ├─ adminModules.js
│  │  │  └─ site.js
│  │  ├─ context/AuthContext.jsx
│  │  ├─ hooks/useScrollReveal.js
│  │  ├─ layouts/
│  │  │  ├─ AdminLayout.jsx
│  │  │  └─ PublicLayout.jsx
│  │  ├─ pages/
│  │  │  ├─ HomePage.jsx
│  │  │  ├─ AboutPage.jsx
│  │  │  ├─ ProgramsPage.jsx
│  │  │  ├─ ProgramDetailPage.jsx
│  │  │  ├─ BlogListPage.jsx
│  │  │  ├─ BlogDetailPage.jsx
│  │  │  ├─ EventsPage.jsx
│  │  │  ├─ GalleryPage.jsx
│  │  │  ├─ FacultyPage.jsx
│  │  │  ├─ NoticesPage.jsx
│  │  │  ├─ AdmissionsPage.jsx
│  │  │  ├─ ContactPage.jsx
│  │  │  ├─ NotFoundPage.jsx
│  │  │  └─ admin/
│  │  │     ├─ AdminLoginPage.jsx
│  │  │     ├─ AdminDashboardPage.jsx
│  │  │     ├─ AdminModulePage.jsx
│  │  │     └─ AdminHomeSettingsPage.jsx
│  │  ├─ styles/index.css
│  │  ├─ utils/url.js
│  │  ├─ App.jsx
│  │  └─ main.jsx
│  ├─ tailwind.config.js
│  ├─ vite.config.js
│  └─ package.json
├─ server/
│  ├─ scripts/seedAdmin.js
│  ├─ src/
│  │  ├─ config/db.js
│  │  ├─ constants/roles.js
│  │  ├─ controllers/
│  │  │  ├─ authController.js
│  │  │  ├─ admin/
│  │  │  │  ├─ crudFactory.js
│  │  │  │  ├─ dashboardController.js
│  │  │  │  ├─ resourcesController.js
│  │  │  │  ├─ settingsController.js
│  │  │  │  └─ uploadController.js
│  │  │  └─ public/
│  │  │     ├─ inquiryController.js
│  │  │     └─ publicController.js
│  │  ├─ middlewares/
│  │  │  ├─ auth.js
│  │  │  ├─ authorize.js
│  │  │  ├─ errorHandler.js
│  │  │  ├─ notFound.js
│  │  │  └─ upload.js
│  │  ├─ models/
│  │  │  ├─ User.js
│  │  │  ├─ Program.js
│  │  │  ├─ Blog.js
│  │  │  ├─ Event.js
│  │  │  ├─ Gallery.js
│  │  │  ├─ Testimonial.js
│  │  │  ├─ Faculty.js
│  │  │  ├─ Notice.js
│  │  │  ├─ Inquiry.js
│  │  │  ├─ Admission.js
│  │  │  └─ Setting.js
│  │  ├─ routes/
│  │  │  ├─ authRoutes.js
│  │  │  ├─ publicRoutes.js
│  │  │  └─ adminRoutes.js
│  │  ├─ utils/
│  │  │  ├─ apiError.js
│  │  │  ├─ asyncHandler.js
│  │  │  └─ jwt.js
│  │  ├─ app.js
│  │  └─ server.js
│  ├─ uploads/.gitkeep
│  └─ package.json
└─ README.md
```

## MySQL Tables (Models)
- `users`
- `programs`
- `blogs`
- `events`
- `gallery`
- `testimonials`
- `faculty`
- `notices`
- `inquiries`
- `admissions`
- `settings` (homepage CMS sections)

## Backend API Overview

### Auth
- `POST /api/auth/login`
- `GET /api/auth/me`

### Public
- `GET /api/public/home`
- `GET /api/public/programs`
- `GET /api/public/programs/:slug`
- `GET /api/public/blogs`
- `GET /api/public/blogs/:slug`
- `GET /api/public/events`
- `GET /api/public/gallery`
- `GET /api/public/testimonials`
- `GET /api/public/faculty`
- `GET /api/public/notices`
- `POST /api/public/inquiries/contact`
- `POST /api/public/inquiries/admission`

### Admin (JWT + Role protected)
- `GET /api/admin/dashboard/overview`
- `GET /api/admin/settings/home`
- `PUT /api/admin/settings/home`
- `POST /api/admin/uploads/image`
- CRUD routes for:
  - `/api/admin/programs`
  - `/api/admin/blogs`
  - `/api/admin/events`
  - `/api/admin/gallery`
  - `/api/admin/testimonials`
  - `/api/admin/faculty`
  - `/api/admin/notices`
  - `/api/admin/inquiries`
  - `/api/admin/admissions`

## JWT Auth + Role Based Access
- Token generated at login in `server/src/controllers/authController.js`
- Role checks via:
  - `server/src/middlewares/auth.js`
  - `server/src/middlewares/authorize.js`
- Admin routes are guarded in `server/src/routes/adminRoutes.js`

## MVC + Example CRUD Controller
- Generic CRUD factory:
  - `server/src/controllers/admin/crudFactory.js`
- Module-level controller mapping:
  - `server/src/controllers/admin/resourcesController.js`

This gives reusable CRUD behavior while keeping module-specific search/sort options.

## Tailwind Theme (Blue + Gold)
Configured in `client/tailwind.config.js`:
- `primary: #1E3A8A`
- `secondary: #2563EB`
- `accent: #F59E0B`
- `surface: #F8FAFC`
- `ink: #0F172A`
- `success: #059669`
- `danger: #DC2626`

## GSAP Animation Setup
- Home hero reveal + counters + section reveal:
  - `client/src/pages/HomePage.jsx`
- Scroll utility hook:
  - `client/src/hooks/useScrollReveal.js`
- Timeline animation:
  - `client/src/pages/AboutPage.jsx`
- Navbar hide/show:
  - `client/src/components/layout/Navbar.jsx`

## SEO Setup
- Reusable SEO component:
  - `client/src/components/Seo.jsx`
- Per-page meta tags via `react-helmet-async`
- `client/public/robots.txt`
- `client/public/sitemap.xml` (replace domain with production domain)

## Local Development

### 1) Backend
```bash
cd server
cp .env.example .env
npm install
npm run seed:admin
npm run dev
```
Make sure MySQL is running locally; the app bootstraps the database schema on startup.

### 2) Frontend
```bash
cd client
cp .env.example .env
npm install
npm run dev
```

Default local URLs:
- Frontend: `http://localhost:5173`
- API: `http://localhost:5000`

## Deployment Steps

### Backend (Render/Railway/EC2)
1. Deploy `server/` as Node service.
2. Set env vars: `PORT`, `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL`.
3. Build/start command: `npm install` then `npm start`.
4. Persist uploads with object storage (S3/Cloudinary) for production.

### Frontend (Vercel/Netlify)
1. Deploy `client/`.
2. Set `VITE_API_URL` to your deployed API URL, e.g. `https://api.example.com/api`.
3. Build command: `npm run build`.
4. Serve `dist/`.

### Production Checklist
- Update CORS `CLIENT_URL` in backend env.
- Replace placeholder sitemap domain.
- Use HTTPS.
- Rotate admin credentials and JWT secret.
- Add image CDN/compression pipeline for media-heavy content.
