# Vision Educational Consultancy (Delhi) — Next.js + PHP/MySQL cPanel Website

Premium, animated, mobile-first education and career counselling platform built for **Vision Educational Consultancy** (*A-227, 3rd Floor, Patparganj, Mayur Vihar Phase 1, Delhi 110091*), featuring **4 distinct full-screen design concepts**, custom editorial sample photography, an 18-question interactive Career Self-Check with 6-axis radar chart, and a zero-Composer **PHP 8.2+ & MySQL** backend ready for cPanel shared hosting.

---

## 4 Included Website Designs (Live Switcher Included)
Switch seamlessly between all four designs using the floating bottom-right **Designs** switcher or visit `/designs`:

| # | Route | Design Concept | Palette & Typography | Signature Motion & UI |
|---|---|---|---|---|
| **01** | `/` | **Meridian Constellation** *(Flagship)* | Deep Navy `#0A1128`, Gold `#F4B942`, Teal `#2EC4B6`, Soft White `#F7F5F0` • Sora + Inter | Lazy-loaded 3D React Three Fiber career-path constellation converging on scroll, GSAP pinned horizontal scroll journey, glass cards, editorial sample photography |
| **02** | `/designs/sandstone` | **Sandstone Editorial Atelier** | Sunlit Ivory `#FAF6EE`, Sandstone `#EFE7D8`, Forest Ink `#16241F`, Terracotta `#B85D3B` • Cormorant Garamond + Inter | Asymmetric magazine split hero with parallax framing, interactive photo-sync 6-stage counselling chapters, daylight course ledger |
| **03** | `/designs/heritage` | **Emerald & Brass Scholar** | Heritage Emerald `#0D261F`, Antique Brass `#D4A44C`, Parchment `#F4EFE4` • Cormorant Garamond + Sora | Full-bleed chiaroscuro library hero, interactive Academic Dossier explorer per discipline, classical 6-pillar protocol |
| **04** | `/designs/kinetic` | **Kinetic Swiss Daylight** | Alabaster `#F9FAFB`, Obsidian `#0E1116`, Electric Cobalt `#2563EB`, Amber `#F59E0B` • Space Grotesk + Inter | Swiss architectural bento hero, entrance-exam marquee ticker, live Instant Pathway Explorer widget, hover-photo 6-step index |

---

## Pages & Features
- **Home (`/`) & Design Gallery (`/designs`)**
- **About (`/about`)** — Ethical counselling charter, who we serve, Delhi office details, and `[CLIENT PLACEHOLDER]` team blocks.
- **Courses & Admissions (`/courses`)** — Filterable across Medical, Engineering, Management, BBA/BCA, Law, Education, and Study Abroad with eligibility, entrance exams, duration, and career options.
- **Colleges Directory (`/colleges`)** — Searchable reference directory filterable by course and city with clear informational disclaimer.
- **Career Assessment (`/career-assessment`)** — 18-question animated Interests & Aptitude self-check (explicitly labeled an *indicative self-check, not a certified psychometric test*), 6-axis SVG radar chart, Top 3 suggested streams, and counsellor booking form.
- **Cleanliness & Hygiene (`/cleanliness-hygiene`)** — "Clean & Educated India" institutional division covering floor care machines, color-coded microfiber tools, campus washroom hygiene, 5-zone facility protocol, and bulk/institutional quote form.
- **Blog & Exam Updates (`/blog`)** — Searchable guides with accessible article reader modal.
- **Contact (`/contact`)** — Click-to-call (`011-22756439`, `+91-9810441183`, `+91-9891607171`), WhatsApp button, embedded Mayur Vihar Phase 1 map, and validated enquiry form with honeypot, timing check, consent, and mandatory under-18 parent consent.
- **Staff Admin Panel (`/admin`)** — Password-protected HS256 JWT dashboard to view Enquiries & Career Quiz leads, update status, export CSV, and Create/Edit/Delete Courses, Colleges, and Blog articles.

---

## Tech Stack
- **Frontend:** Next.js 15 (App Router, `output: 'export'`), TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis Smooth Scroll, React Three Fiber + drei, Framer Motion.
- **Backend:** Native PHP 8.2+ REST API (`PDO`, pure-PHP HS256 JWT, bcrypt, sliding-window MySQL rate limiter, UTF-8 mail notifications) + MySQL / MariaDB (`backend/database/database.sql`).
- **Hosting:** Unified `public_html/` cPanel bundle with `.htaccess` routing and 1-click `cpanel_setup.php` installer.

---

## Deploy Live on Netlify (1-Click From GitHub)
This repository includes a pre-configured [`netlify.toml`](./netlify.toml) (`base = "frontend"`, `command = "npm run build"`, `publish = "out"`):

1. Open [app.netlify.com](https://app.netlify.com/) → **Add new site** → **Import an existing project** → **GitHub**.
2. Select **`sanchitaadi/education`** (branch: `main`).
3. Leave build settings at the auto-detected `netlify.toml` defaults and click **Deploy site**.
4. *(Optional)* Once your PHP/MySQL backend is live on cPanel, set `NEXT_PUBLIC_API_URL=https://yourdomain.com/api/v1` in **Netlify → Site configuration → Environment variables** to connect Netlify forms & Admin CMS directly to cPanel MySQL.

---

## Local Development & cPanel Packaging
```powershell
# 1. Run frontend locally (http://localhost:3006)
cd frontend
npm install
npm run dev

# 2. Build static export + stage cPanel public_html + create upload-ready ZIP
cd ..
.\package_cpanel.ps1
```

See [CPANEL_DEPLOYMENT_GUIDE.md](./CPANEL_DEPLOYMENT_GUIDE.md) for 2-minute cPanel deployment steps.
