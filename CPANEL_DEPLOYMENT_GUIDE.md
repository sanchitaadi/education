# Vision Educational Consultancy (Delhi) — cPanel Deployment Guide

This unified package deploys the animated **Next.js 15 static frontend** alongside the zero-Composer **PHP 8.2+ & MySQL REST API** directly into a standard cPanel shared hosting account (`public_html/`).

---

## 1. Prerequisites on cPanel
- **PHP version:** 8.1+ (PHP 8.2 or 8.3 recommended via *cPanel → MultiPHP Manager*).
- **Extensions:** `pdo_mysql` enabled (default on cPanel).
- **Database:** One empty MySQL / MariaDB database and user created in *cPanel → MySQL Database Wizard* with **ALL PRIVILEGES**.

---

## 2. Upload & Extract (2 Minutes)
1. Locate the generated archive:
   `dist_cpanel/vision-consultancy-v2-cpanel-deploy.zip`
2. Open **cPanel → File Manager → `public_html`**.
3. Upload `vision-consultancy-v2-cpanel-deploy.zip` into `public_html/` and click **Extract**.
4. Confirm you now see:
   - `index.html`, `about/`, `courses/`, `colleges/`, `career-assessment/`, `blog/`, `contact/`, `admin/`, `_next/`, `.htaccess`
   - `api/index.php`, `api/.htaccess`, `api/config/`, `api/controllers/`, `api/database/database.sql`
   - `cpanel_setup.php`

---

## 3. Run the 1-Click Installer
1. Open your browser and visit:
   `https://yourdomain.com/cpanel_setup.php`
2. Enter:
   - Your **MySQL Database Name, User, and Password**
   - Your **Live Website URL** (e.g. `https://www.visioneducationalconsultancy.org`)
   - **Client Notification Email** (where enquiry & career quiz lead alerts will be emailed)
   - Your **Staff Admin Email & Strong Password**
3. Click **Install Database & Configure Website**.
   - Imports all 7 MySQL tables (`admin_users`, `enquiries`, `quiz_leads`, `courses`, `colleges`, `blog_posts`, `rate_limits`) and seeds all initial Courses, Colleges, and Exam Updates.
   - Writes `public_html/api/.env` (blocked from public web access by `.htaccess`) with a fresh 64-char cryptographic `JWT_SECRET`.
4. **Important Security Step:** Click the red **Delete `cpanel_setup.php` Now** button immediately after installation completes.

---

## 4. Verify Live Endpoints & Admin Panel
- **API Health Check:** `https://yourdomain.com/api/v1/health` → should return `{"success":true,"status":"ok","db":"connected"}`.
- **Staff Admin Panel:** `https://yourdomain.com/admin/` → sign in with the credentials you created to:
  - View Counselling Enquiries (with Under-18 parent consent flags), update lead status, and export CSV.
  - View Career Self-Check Leads (with 6-axis radar scores & Top 3 suggested streams) and export CSV.
  - Add, edit, or delete **Courses**, **Colleges**, and **Blog / Exam Updates** live without rebuilding the frontend.

---

## 5. Pre-Launch Client Confirmation Checklist
Before announcing the live site, confirm these clearly marked items with the client:
- [ ] **Official Email Address:** Replace `[CONFIRM WITH CLIENT]` in `frontend/src/data/siteData.ts` (and set `ADMIN_NOTIFY_EMAIL` inside `public_html/api/.env`).
- [ ] **Office Hours:** Update `officeHours` in `frontend/src/data/siteData.ts`.
- [ ] **Optional Verified Placeholders:** Replace `[CLIENT PLACEHOLDER]` slots on the Home & About pages (verified tenure/counts, genuine client-approved testimonials, real counsellor profiles) only with verified client facts.
- [ ] **SSL / HTTPS:** Enable AutoSSL in cPanel and uncomment the HTTPS redirect lines in `public_html/.htaccess`.

---

## Rebuilding After Frontend Copy Changes
From the project root in PowerShell:
```powershell
.\package_cpanel.ps1
```
This runs TypeScript verification, builds the static export, and regenerates `dist_cpanel/vision-consultancy-v2-cpanel-deploy.zip`.
