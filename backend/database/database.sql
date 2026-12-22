-- Vision Educational Consultancy (Delhi) — v2 MySQL / MariaDB Schema & Seeds
-- Charset: utf8mb4 for full Unicode compatibility on cPanel shared hosting.

SET NAMES utf8mb4;
SET time_zone = '+05:30';

CREATE TABLE IF NOT EXISTS admin_users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  last_login_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS enquiries (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reference_id VARCHAR(32) NOT NULL UNIQUE,
  full_name VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(160) NULL,
  student_stage VARCHAR(80) NOT NULL,
  interest_area VARCHAR(120) NOT NULL,
  message TEXT NULL,
  is_under_18 TINYINT(1) NOT NULL DEFAULT 0,
  parent_name VARCHAR(120) NULL,
  consent_confirmed TINYINT(1) NOT NULL DEFAULT 1,
  parent_consent_confirmed TINYINT(1) NOT NULL DEFAULT 0,
  source VARCHAR(60) NOT NULL DEFAULT 'website',
  status ENUM('new', 'contacted', 'scheduled', 'closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_enquiries_status (status),
  INDEX idx_enquiries_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quiz_leads (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  report_code VARCHAR(32) NOT NULL UNIQUE,
  full_name VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(160) NULL,
  student_stage VARCHAR(80) NOT NULL,
  scores_json LONGTEXT NOT NULL,
  top_streams_json LONGTEXT NOT NULL,
  is_under_18 TINYINT(1) NOT NULL DEFAULT 0,
  parent_name VARCHAR(120) NULL,
  consent_confirmed TINYINT(1) NOT NULL DEFAULT 1,
  parent_consent_confirmed TINYINT(1) NOT NULL DEFAULT 0,
  wants_counselling TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_quiz_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS courses (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  category VARCHAR(40) NOT NULL,
  title VARCHAR(220) NOT NULL,
  degree_tag VARCHAR(120) NOT NULL,
  duration VARCHAR(140) NOT NULL,
  eligibility TEXT NOT NULL,
  entrance_exams_json LONGTEXT NOT NULL,
  career_options_json LONGTEXT NOT NULL,
  summary TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 100,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_courses_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS colleges (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(220) NOT NULL,
  city VARCHAR(80) NOT NULL,
  state VARCHAR(80) NOT NULL,
  course_category VARCHAR(40) NOT NULL,
  institution_type VARCHAR(160) NOT NULL,
  exams_accepted_json LONGTEXT NOT NULL,
  overview TEXT NOT NULL,
  recognition VARCHAR(160) NOT NULL,
  sort_order INT NOT NULL DEFAULT 100,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_colleges_cat_city (course_category, city)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS blog_posts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(110) NOT NULL UNIQUE,
  category VARCHAR(60) NOT NULL,
  title VARCHAR(240) NOT NULL,
  read_time VARCHAR(40) NOT NULL DEFAULT '4 min read',
  updated_label VARCHAR(80) NOT NULL DEFAULT 'Admission Guide',
  excerpt TEXT NOT NULL,
  content_json LONGTEXT NOT NULL,
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_blog_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS rate_limits (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ip_hash CHAR(64) NOT NULL,
  bucket VARCHAR(40) NOT NULL,
  created_epoch INT UNSIGNED NOT NULL,
  INDEX idx_rl_lookup (ip_hash, bucket, created_epoch)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- SEED DATA: COURSES (9 Factual Disciplines)
-- =====================================================================
INSERT IGNORE INTO courses (slug, category, title, degree_tag, duration, eligibility, entrance_exams_json, career_options_json, summary, sort_order) VALUES
('mbbs-india', 'Medical', 'MBBS (Bachelor of Medicine & Bachelor of Surgery)', 'Undergraduate Medical', '5.5 Years (4.5 yrs + 1 yr internship)', '10+2 with Physics, Chemistry, Biology & English (min. 50% PCB for General; category norms apply) + NEET UG qualification.', '["NEET UG"]', '["Clinical Physician","MD / MS / DNB Specialist","Hospital Administration","Medical Research & Public Health"]', 'Foundational medical degree regulated by the National Medical Commission (NMC), filled through MCC All-India Quota, Deemed, and State counselling portals.', 10),
('bds-allied-health', 'Medical', 'BDS, BPT & Allied Health Sciences', 'Dental & Rehabilitation', '4 to 5 Years (varies by programme)', '10+2 with Physics, Chemistry & Biology; NEET UG required for BDS; institutional/state tests for BPT & Allied Health.', '["NEET UG (BDS)","CUET / State CETs (Allied Health)"]', '["Dental Surgeon","Physiotherapist","Clinical Nutritionist","Healthcare Diagnostics Specialist"]', 'Patient-facing healthcare careers offering clinical independence across dentistry, physiotherapy, optometry, and diagnostic sciences.', 20),
('btech-core-cs', 'Engineering', 'B.Tech / B.E. (Computer Science, AI, ECE, Mechanical & Core)', 'Undergraduate Engineering', '4 Years (8 Semesters)', '10+2 with Physics, Chemistry & Mathematics (minimum aggregate varies by university/board).', '["JEE Main","JEE Advanced","CUET","State CETs (COMEDK, MHT-CET, IPU)","Private Univ. Tests (VITEEE, MET)"]', '["Software & AI Engineer","Electronics & VLSI Designer","Core Infrastructure / Mechanical Engineer","Product & Systems Architect"]', 'Technical foundation across software systems, artificial intelligence, hardware engineering, renewable energy, and industrial design.', 30),
('mba-pgdm', 'Management', 'MBA / PGDM (General, Finance, Marketing, Analytics & HR)', 'Postgraduate Management', '2 Years (Full-Time)', 'Recognized Bachelor’s degree in any discipline (typically min. 50% marks; relaxation per category guidelines).', '["CAT","XAT","NMAT","SNAP","CMAT","MAT","GMAT"]', '["Management Consultant","Corporate Finance & Banking","Brand & Growth Manager","Business Analytics Lead"]', 'Postgraduate leadership pathway preparing graduates from engineering, commerce, or humanities backgrounds for strategic business roles.', 40),
('bba-integrated', 'BBA/BCA', 'BBA / BMS (Bachelor of Business Administration)', 'Undergraduate Business', '3 to 4 Years (per NEP Honours structure)', '10+2 in any stream (Commerce, Science, or Humanities) from a recognized board.', '["CUET UG","IPMAT","IPU CET","SET","NPAT"]', '["Business Analyst","Operations & Supply Chain Associate","Marketing Strategist","Foundation for MBA / CFA"]', 'Early management education covering accounting, economics, organizational strategy, and digital commerce directly after Class 12.', 50),
('bca-tech', 'BBA/BCA', 'BCA (Bachelor of Computer Applications)', 'Undergraduate Computing', '3 to 4 Years (per NEP Honours structure)', '10+2 from a recognized board (some universities require Mathematics or Computer Science at 10+2).', '["CUET UG","IPU CET","SET","University Entrance Tests"]', '["Full-Stack Web / Mobile Developer","Cloud & DevOps Associate","Data Analyst","MCA / M.Sc. Computer Science"]', 'Practical software development and computing pathway accessible to students from both PCM and non-PCM backgrounds depending on university rules.', 60),
('integrated-law', 'Law', '5-Year Integrated BA-LLB / BBA-LLB (Hons.) & 3-Year LLB', 'Legal Studies (BCI Regulated)', '5 Years after 12th • 3 Years after Graduation', '10+2 in any stream for 5-year integrated programmes; recognized Bachelor’s degree for 3-year LLB.', '["CLAT","AILET","SLAT","CUET UG / PG","MH-CET Law"]', '["Corporate & M&A Lawyer","Litigation Counsel","Judicial Services (PCS-J)","Policy, Compliance & Legal Advisory"]', 'Structured legal training approved by the Bar Council of India across National Law Universities, central universities, and recognized law schools.', 70),
('bed-education', 'Education', 'B.Ed / Integrated BA-B.Ed & B.Sc-B.Ed (NCTE Regulated)', 'Teacher Education', '2 Years after Graduation • 4 Years Integrated (ITEP)', 'Graduation (min. 50% typical norm) for 2-year B.Ed; 10+2 for 4-year Integrated Teacher Education Programme (ITEP).', '["NCET (for ITEP)","CUET PG","IPU CET","State B.Ed Entrances"]', '["School Educator (TGT / PGT via CTET/TET)","Curriculum & EdTech Designer","Academic Coordinator","Educational Counsellor"]', 'NCTE-regulated teacher training preparing graduates and 10+2 aspirants for school teaching, pedagogy, and institutional leadership.', 80),
('study-abroad-ug-pg', 'Study Abroad', 'International Undergraduate, Master’s & Overseas Medical Guidance', 'Global Higher Education', '1–2 Yrs (Master’s) • 3–4 Yrs (UG) • 6 Yrs (Overseas MD/MBBS)', 'Academic transcripts (10+2 / Graduation), English proficiency, and country-specific regulatory criteria (e.g., NEET + NMC FMGL norms for overseas MBBS).', '["IELTS / TOEFL / PTE","SAT / ACT (select UG)","GRE / GMAT (select PG)","NEET UG (mandatory for Indian students pursuing MBBS abroad)"]', '["Global STEM & Research Roles","International Business & Finance","Cross-Border Healthcare Pathways (subject to licensing exams)"]', 'Objective planning across destination budgets, recognition guidelines, application essays, scholarship timelines, and visa documentation.', 90);

-- =====================================================================
-- SEED DATA: COLLEGES (14 Informational Reference Entries)
-- =====================================================================
INSERT IGNORE INTO colleges (slug, name, city, state, course_category, institution_type, exams_accepted_json, overview, recognition, sort_order) VALUES
('aiims-delhi-info', 'All India Institute of Medical Sciences (AIIMS), New Delhi', 'Delhi NCR', 'Delhi', 'Medical', 'Institute of National Importance (Public)', '["NEET UG","INI-CET"]', 'Public premier medical institute filled strictly through national merit counselling via MCC.', 'Statutory / NMC Recognized', 10),
('himsr-delhi-info', 'Hamdard Institute of Medical Sciences & Research (HIMSR)', 'Delhi NCR', 'Delhi', 'Medical', 'Deemed University Medical College', '["NEET UG","NEET PG"]', 'Medical institution in South Delhi participating in MCC Deemed University counselling rounds.', 'NMC Recognized', 20),
('kmc-manipal-info', 'Kasturba Medical College (MAHE)', 'Manipal', 'Karnataka', 'Medical', 'Deemed University Medical College', '["NEET UG","NEET PG"]', 'Established multidisciplinary medical campus admitting students through centralized MCC Deemed counselling.', 'NMC Recognized', 30),
('ggsipu-delhi-info', 'Guru Gobind Singh Indraprastha University (GGSIPU) Campuses', 'Delhi NCR', 'Delhi', 'Engineering', 'State Public University & Affiliated Colleges', '["JEE Main","IPU CET","CUET"]', 'Major Delhi NCR state university offering B.Tech, BBA, BCA, Law, and B.Ed across university schools and affiliated institutes.', 'UGC & AICTE Recognized', 40),
('rvce-bengaluru-info', 'R.V. College of Engineering', 'Bengaluru', 'Karnataka', 'Engineering', 'Autonomous Private Engineering College', '["KCET","COMEDK UGET"]', 'Well-known autonomous engineering institution in Bengaluru offering Computer Science, ECE, Aerospace, and core branches.', 'AICTE & NBA Accredited', 50),
('vit-vellore-info', 'Vellore Institute of Technology (VIT)', 'Vellore', 'Tamil Nadu', 'Engineering', 'Institution of Eminence (Deemed)', '["VITEEE"]', 'Large multidisciplinary engineering campus offering flexible credit curricula across technology and sciences.', 'UGC & AICTE Recognized', 60),
('fms-du-info', 'Faculty of Management Studies (University of Delhi)', 'Delhi NCR', 'Delhi', 'Management', 'Central Public University', '["CAT"]', 'Public management faculty under the University of Delhi admitting MBA candidates via CAT and interview rounds.', 'UGC Recognized', 70),
('nmims-mumbai-info', 'SVKM’s NMIMS School of Business Management', 'Mumbai', 'Maharashtra', 'Management', 'Deemed-to-be University', '["NMAT by GMAC"]', 'Mumbai management school offering MBA Core, Finance, HR, and Analytics programmes.', 'UGC Recognized', 80),
('christ-blr-info', 'CHRIST (Deemed to be University)', 'Bengaluru', 'Karnataka', 'BBA/BCA', 'Deemed-to-be University', '["CUET / University Entrance & Interview"]', 'Multidisciplinary undergraduate campus offering BBA, BCA, Commerce, and Humanities Honours programmes.', 'UGC Recognized', 90),
('nlu-delhi-info', 'National Law University, Delhi (NLUD)', 'Delhi NCR', 'Delhi', 'Law', 'Public National Law University', '["AILET"]', 'Premier public law university in Dwarka, Delhi admitting 5-year BA-LLB (Hons.) candidates via AILET.', 'BCI & UGC Recognized', 100),
('sls-pune-info', 'Symbiosis Law School (Pune & Noida)', 'Pune', 'Maharashtra', 'Law', 'Deemed University Law Faculty', '["SLAT"]', 'Offers 5-year integrated BA-LLB (Hons.) and BBA-LLB (Hons.) programmes via SLAT and personal interaction.', 'BCI Approved', 110),
('cie-du-bed-info', 'Central Institute of Education (Dept. of Education, DU)', 'Delhi NCR', 'Delhi', 'Education', 'Central Public University', '["CUET PG"]', 'Historic teacher-education department under the University of Delhi offering NCTE-recognized B.Ed and M.Ed degrees.', 'NCTE & UGC Recognized', 120),
('global-public-track', 'Public Universities Directory — UK, Germany, Canada & Australia', 'International', 'Overseas', 'Study Abroad', 'Accredited Public International Campuses', '["IELTS / TOEFL","SAT / GRE (varies)"]', 'Informational reference for students comparing tuition tiers, post-study work rules, and intake deadlines abroad. Confirm specific university shortlists with a counsellor.', 'Country Ministry Accredited', 130),
('nmc-overseas-mbbs-ref', 'NMC-Compliant Overseas Medical Track — Reference Guide', 'International', 'Overseas', 'Study Abroad', 'Foreign Medical Universities (Subject to NMC FMGL Rules)', '["NEET UG Qualified (Mandatory for Indian Nationals)"]', 'We guide families on verifying NMC FMGL 2021 rules (54-month duration, 12-month internship, English medium, host-country licensing) before considering any foreign medical university.', 'Verify Current NMC Gazette & WDOMS Listing', 140);

-- =====================================================================
-- SEED DATA: BLOG & EXAM UPDATES (5 Factual Guides)
-- =====================================================================
INSERT IGNORE INTO blog_posts (slug, category, title, read_time, updated_label, excerpt, content_json) VALUES
('choosing-stream-after-class-10', 'Stream Guidance', 'How Students & Parents Should Compare PCM, PCB, Commerce, and Humanities After Class 10', '5 min read', 'Admission Guide', 'A calm, practical framework to evaluate subject combinations based on aptitude, career eligibility rules, and long-term flexibility—without peer pressure.', '["Selecting subjects after Class 10 shapes which entrance examinations remain open two years later. For instance, Mathematics at 10+2 is essential for B.Tech, Architecture (B.Arch), and several quantitative economics degrees, while Biology is mandatory for NEET UG.","However, many modern high-growth degrees—including 5-year Integrated Law (CLAT/AILET), BBA/BMS, Mass Communication, Design (UCEED/NID), and Psychology—accept students from any Class 12 stream.","Before locking a stream, review three factors together: (1) comfort with daily subject workload rather than one exam score, (2) an indicative interest and aptitude self-check, and (3) a realistic discussion between student and parents on career timelines and budgets."]'),
('understanding-neet-ug-counselling', 'Medical & NEET', 'Understanding NEET UG Counselling: MCC All-India Quota, Deemed Universities & State Portals', '6 min read', 'Exam & Process Update', 'A clear breakdown of how medical counselling rounds work, key domicile/category documents to verify early, and why choice-locking order matters.', '["Qualifying NEET UG is only step one—medical admissions across India are executed through distinct official counselling authorities: MCC (Medical Counselling Committee) for 15% All-India Quota, Central Institutions (AIIMS/JIPMER/BHU/AMU), and Deemed Universities, alongside individual State Counselling Authorities for 85% state seats and private medical colleges.","Families should verify category certificates (EWS, Central OBC-NCL vs. State OBC), domicile eligibility, and security deposit/forfeiture rules well before Round 1 registrations open.","Always rely strictly on official MCC (mcc.nic.in) and respective State Directorate portals for current seat matrices, fee circulars, and round dates."]'),
('cuet-ug-and-delhi-admissions', 'Engineering & CUET', 'CUET UG & JEE Main Planning for Delhi NCR Students: Mapping Domain Subjects Correctly', '4 min read', 'Delhi NCR Guide', 'Avoid common domain-subject mapping mistakes when applying to central universities, GGSIPU, and engineering colleges from Delhi NCR.', '["Under CUET UG rules, central universities such as the University of Delhi generally require candidates to appear in CUET domain tests corresponding strictly to subjects studied and passed in Class 12.","Students targeting both Engineering (JEE Main) and Delhi NCR undergraduate options (such as JAC Delhi, GGSIPU, or CUET-based B.Sc./BBA/Economics programmes) benefit from maintaining one unified registration and counselling calendar starting in Class 12 Term 1."]'),
('nmc-checklist-mbbs-abroad', 'Study Abroad', 'Before Considering MBBS Abroad: Checking Official NMC FMGL 2021 Compliance Norms', '5 min read', 'Regulatory Checklist', 'Essential questions every Indian parent should verify regarding course duration, English medium, clinical internship, and licensing eligibility before paying any overseas fee.', '["Indian students planning to pursue an undergraduate medical qualification outside India must qualify NEET UG in the relevant admission window and verify that the foreign programme satisfies the National Medical Commission (NMC) Foreign Medical Graduate Licentiate (FMGL) Regulations.","Key points to verify directly against official circulars include: a minimum 54-month course duration, an additional 12-month supervised internship at the same institution, complete English-medium instruction, and eligibility to obtain a licence to practice medicine in the host country.","Never rely solely on verbal assurances—request written official university fee schedules and verify current regulatory status directly."]'),
('clat-and-management-after-12th', 'Law & Mgmt', '5-Year Integrated Law (CLAT / AILET) vs. BBA / IPMAT: High-Clarity Paths Open to All Streams', '4 min read', 'Career Explainer', 'How students from Humanities, Commerce, or Science can prepare for aptitude-based law and management entrances alongside Class 12 board exams.', '["Unlike syllabus-heavy engineering and medical entrances, tests such as CLAT, AILET, SLAT, and IPMAT focus strongly on reading comprehension, legal/logical reasoning, current affairs, and quantitative aptitude.","Because CLAT and AILET typically occur in December—ahead of Class 12 board examinations—early awareness in Class 11 gives students a calm, structured advantage."]');
