'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  Download,
  Edit3,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Newspaper,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { v2Api } from '@/lib/api';
import {
  COURSE_CATEGORIES,
  COURSES_DATA,
  type CourseCategory,
  type CourseItem,
} from '@/data/coursesData';
import { COLLEGES_DATA, type CollegeRecord } from '@/data/collegesData';
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogPostItem } from '@/data/blogData';

type AdminTab = 'enquiries' | 'quiz' | 'courses' | 'colleges' | 'blogs';

interface EnquiryRow {
  id: number;
  reference_id: string;
  full_name: string;
  phone: string;
  email: string | null;
  student_stage: string;
  interest_area: string;
  message: string | null;
  is_under_18: boolean;
  parent_name: string | null;
  consent_confirmed: boolean;
  parent_consent_confirmed: boolean;
  source: string;
  status: 'new' | 'contacted' | 'scheduled' | 'closed';
  created_at: string;
}

interface QuizLeadRow {
  id: number;
  report_code: string;
  full_name: string;
  phone: string;
  email: string | null;
  student_stage: string;
  scores: Record<string, number>;
  top_streams: string[];
  is_under_18: boolean;
  parent_name: string | null;
  consent_confirmed: boolean;
  parent_consent_confirmed: boolean;
  wants_counselling: boolean;
  created_at: string;
}

interface DashboardStats {
  enquiries_total: number;
  enquiries_new: number;
  quiz_leads_total: number;
  courses_total: number;
  colleges_total: number;
  blogs_total: number;
}

const TOKEN_KEY = 'vec_v2_admin_token';
const VALID_COURSE_CATS = COURSE_CATEGORIES.filter((c): c is CourseCategory => c !== 'All');
const VALID_BLOG_CATS = BLOG_CATEGORIES.filter((c) => c !== 'All');

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export const AdminPanelClient: React.FC = () => {
  const [token, setToken] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string>('');
  const [authChecking, setAuthChecking] = useState(true);
  const [demoPreviewMode, setDemoPreviewMode] = useState(false);

  // Login Form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginBusy, setLoginBusy] = useState(false);
  const [backendOfflineHint, setBackendOfflineHint] = useState(false);

  // Dashboard Data
  const [tab, setTab] = useState<AdminTab>('enquiries');
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [stats, setStats] = useState<DashboardStats>({
    enquiries_total: 0,
    enquiries_new: 0,
    quiz_leads_total: 0,
    courses_total: COURSES_DATA.length,
    colleges_total: COLLEGES_DATA.length,
    blogs_total: BLOG_POSTS.length,
  });
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [quizLeads, setQuizLeads] = useState<QuizLeadRow[]>([]);
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [colleges, setColleges] = useState<CollegeRecord[]>([]);
  const [blogs, setBlogs] = useState<BlogPostItem[]>([]);

  // Course Editor State
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState<number | null>(null);
  const [courseForm, setCourseForm] = useState({
    slug: '',
    category: 'Medical' as CourseCategory,
    title: '',
    degreeTag: '',
    duration: '',
    eligibility: '',
    entranceExams: '',
    careerOptions: '',
    summary: '',
  });

  // College Editor State
  const [collegeModalOpen, setCollegeModalOpen] = useState(false);
  const [editingCollegeId, setEditingCollegeId] = useState<number | null>(null);
  const [collegeForm, setCollegeForm] = useState({
    slug: '',
    name: '',
    city: 'Delhi NCR',
    state: 'Delhi',
    courseCategory: 'Medical' as CourseCategory,
    institutionType: '',
    recognition: '',
    examsAccepted: '',
    overview: '',
  });

  // Blog Editor State
  const [blogModalOpen, setBlogModalOpen] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState<number | null>(null);
  const [blogForm, setBlogForm] = useState({
    slug: '',
    category: 'Stream Guidance' as BlogPostItem['category'],
    title: '',
    readTime: '5 min read',
    updatedLabel: 'Exam Update',
    excerpt: '',
    contentText: '',
  });

  const [savingItem, setSavingItem] = useState(false);

  const flash = useCallback((type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 4000);
  }, []);

  const loadAllAdminData = useCallback(async (jwt: string) => {
    setLoadingData(true);
    const [dashRes, enqRes, quizRes, crsRes, colRes, blogRes] = await Promise.all([
      v2Api.adminDashboard(jwt),
      v2Api.adminEnquiries(jwt),
      v2Api.adminQuizLeads(jwt),
      v2Api.getCourses(),
      v2Api.getColleges(),
      v2Api.getBlogs(),
    ]);

    if (dashRes.success && dashRes.stats) {
      setStats(dashRes.stats as DashboardStats);
    }
    if (enqRes.success && Array.isArray(enqRes.enquiries)) {
      setEnquiries(enqRes.enquiries as EnquiryRow[]);
    }
    if (quizRes.success && Array.isArray(quizRes.quiz_leads)) {
      setQuizLeads(quizRes.quiz_leads as QuizLeadRow[]);
    }
    if (crsRes.success && Array.isArray(crsRes.courses)) {
      setCourses(crsRes.courses as CourseItem[]);
    }
    if (colRes.success && Array.isArray(colRes.colleges)) {
      setColleges(colRes.colleges as CollegeRecord[]);
    }
    if (blogRes.success && Array.isArray(blogRes.blogs)) {
      setBlogs(blogRes.blogs as BlogPostItem[]);
    }
    setLoadingData(false);
  }, []);

  useEffect(() => {
    const saved = window.localStorage.getItem(TOKEN_KEY);
    if (!saved) {
      setAuthChecking(false);
      return;
    }
    v2Api.adminMe(saved).then((res) => {
      if (res.success && res.admin) {
        const a = res.admin as { email?: string };
        setToken(saved);
        setAdminEmail(a.email || 'Admin');
        loadAllAdminData(saved);
      } else {
        window.localStorage.removeItem(TOKEN_KEY);
      }
      setAuthChecking(false);
    });
  }, [loadAllAdminData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setBackendOfflineHint(false);
    if (!loginEmail.trim() || !loginPassword) {
      setLoginError('Please enter your admin email and password.');
      return;
    }

    setLoginBusy(true);
    const res = await v2Api.adminLogin(loginEmail.trim(), loginPassword);
    setLoginBusy(false);

    if (res.offlineFallback) {
      setBackendOfflineHint(true);
      setLoginError(
        'PHP backend API is not active in local Next.js preview. Deploy on cPanel and run cpanel_setup.php to enable live login & MySQL storage.',
      );
      return;
    }

    if (!res.success || typeof res.token !== 'string') {
      setLoginError(res.message || 'Invalid admin email or password.');
      return;
    }

    window.localStorage.setItem(TOKEN_KEY, res.token);
    setToken(res.token);
    setDemoPreviewMode(false);
    setAdminEmail(((res.admin as { email?: string } | undefined)?.email) || loginEmail.trim());
    setLoginPassword('');
    loadAllAdminData(res.token);
  };

  const enterLocalPreview = () => {
    setDemoPreviewMode(true);
    setAdminEmail('Local Read-Only Preview');
    setCourses(COURSES_DATA.map((c, idx) => ({ ...c, dbId: idx + 1 })));
    setColleges(COLLEGES_DATA.map((c, idx) => ({ ...c, dbId: idx + 1 })));
    setBlogs(BLOG_POSTS.map((b, idx) => ({ ...b, dbId: idx + 1 })));
    setEnquiries([]);
    setQuizLeads([]);
    setStats({
      enquiries_total: 0,
      enquiries_new: 0,
      quiz_leads_total: 0,
      courses_total: COURSES_DATA.length,
      colleges_total: COLLEGES_DATA.length,
      blogs_total: BLOG_POSTS.length,
    });
  };

  const handleLogout = () => {
    window.localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setDemoPreviewMode(false);
    setAdminEmail('');
  };

  const handleStatusChange = async (id: number, status: EnquiryRow['status']) => {
    if (!token) {
      flash('err', 'Connect PHP backend on cPanel to persist lead status updates.');
      return;
    }
    const res = await v2Api.adminUpdateEnquiry(token, id, status);
    if (!res.success) {
      flash('err', res.message || 'Failed to update enquiry status.');
      return;
    }
    setEnquiries((prev) => prev.map((row) => (row.id === id ? { ...row, status } : row)));
    flash('ok', `Lead #${id} marked as ${status}.`);
  };

  // --- COURSE CRUD ---
  const openNewCourse = () => {
    setEditingCourseId(null);
    setCourseForm({
      slug: '',
      category: 'Medical',
      title: '',
      degreeTag: '',
      duration: '',
      eligibility: '',
      entranceExams: '',
      careerOptions: '',
      summary: '',
    });
    setCourseModalOpen(true);
  };

  const openEditCourse = (item: CourseItem) => {
    setEditingCourseId(item.dbId ?? null);
    setCourseForm({
      slug: item.id,
      category: item.category,
      title: item.title,
      degreeTag: item.degreeTag,
      duration: item.duration,
      eligibility: item.eligibility,
      entranceExams: item.entranceExams.join(', '),
      careerOptions: item.careerOptions.join(', '),
      summary: item.summary,
    });
    setCourseModalOpen(true);
  };

  const saveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      flash('err', 'Read-only local preview. Sign in on cPanel to save database changes.');
      return;
    }
    setSavingItem(true);
    const payload = {
      slug: courseForm.slug.trim() || slugify(courseForm.title),
      category: courseForm.category,
      title: courseForm.title.trim(),
      degree_tag: courseForm.degreeTag.trim(),
      duration: courseForm.duration.trim(),
      eligibility: courseForm.eligibility.trim(),
      entrance_exams: courseForm.entranceExams
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      career_options: courseForm.careerOptions
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      summary: courseForm.summary.trim(),
    };
    const res = await v2Api.adminSaveCourse(token, payload, editingCourseId ?? undefined);
    setSavingItem(false);
    if (!res.success) {
      flash('err', res.message || 'Could not save course.');
      return;
    }
    setCourseModalOpen(false);
    flash('ok', editingCourseId ? 'Course updated.' : 'New course created.');
    loadAllAdminData(token);
  };

  const deleteCourse = async (dbId?: number) => {
    if (!dbId || !token) {
      flash('err', 'Sign in on live cPanel backend to delete records.');
      return;
    }
    if (!window.confirm('Delete this course from the live website?')) return;
    const res = await v2Api.adminDeleteCourse(token, dbId);
    if (!res.success) {
      flash('err', res.message || 'Failed to delete course.');
      return;
    }
    flash('ok', 'Course deleted.');
    loadAllAdminData(token);
  };

  // --- COLLEGE CRUD ---
  const openNewCollege = () => {
    setEditingCollegeId(null);
    setCollegeForm({
      slug: '',
      name: '',
      city: 'Delhi NCR',
      state: 'Delhi',
      courseCategory: 'Medical',
      institutionType: '',
      recognition: '',
      examsAccepted: '',
      overview: '',
    });
    setCollegeModalOpen(true);
  };

  const openEditCollege = (item: CollegeRecord) => {
    setEditingCollegeId(item.dbId ?? null);
    setCollegeForm({
      slug: item.id,
      name: item.name,
      city: item.city,
      state: item.state,
      courseCategory: item.courseCategory,
      institutionType: item.institutionType,
      recognition: item.recognition,
      examsAccepted: item.examsAccepted.join(', '),
      overview: item.overview,
    });
    setCollegeModalOpen(true);
  };

  const saveCollege = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      flash('err', 'Read-only local preview. Sign in on cPanel to save database changes.');
      return;
    }
    setSavingItem(true);
    const payload = {
      slug: collegeForm.slug.trim() || slugify(collegeForm.name),
      name: collegeForm.name.trim(),
      city: collegeForm.city.trim(),
      state: collegeForm.state.trim(),
      course_category: collegeForm.courseCategory,
      institution_type: collegeForm.institutionType.trim(),
      recognition: collegeForm.recognition.trim(),
      exams_accepted: collegeForm.examsAccepted
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      overview: collegeForm.overview.trim(),
    };
    const res = await v2Api.adminSaveCollege(token, payload, editingCollegeId ?? undefined);
    setSavingItem(false);
    if (!res.success) {
      flash('err', res.message || 'Could not save college.');
      return;
    }
    setCollegeModalOpen(false);
    flash('ok', editingCollegeId ? 'College updated.' : 'New college added.');
    loadAllAdminData(token);
  };

  const deleteCollege = async (dbId?: number) => {
    if (!dbId || !token) {
      flash('err', 'Sign in on live cPanel backend to delete records.');
      return;
    }
    if (!window.confirm('Delete this college listing from the website?')) return;
    const res = await v2Api.adminDeleteCollege(token, dbId);
    if (!res.success) {
      flash('err', res.message || 'Failed to delete college.');
      return;
    }
    flash('ok', 'College deleted.');
    loadAllAdminData(token);
  };

  // --- BLOG CRUD ---
  const openNewBlog = () => {
    setEditingBlogId(null);
    setBlogForm({
      slug: '',
      category: 'Stream Guidance',
      title: '',
      readTime: '5 min read',
      updatedLabel: 'Exam Update',
      excerpt: '',
      contentText: '',
    });
    setBlogModalOpen(true);
  };

  const openEditBlog = (item: BlogPostItem) => {
    setEditingBlogId(item.dbId ?? null);
    setBlogForm({
      slug: item.id,
      category: item.category,
      title: item.title,
      readTime: item.readTime,
      updatedLabel: item.updatedLabel,
      excerpt: item.excerpt,
      contentText: item.content.join('\n\n'),
    });
    setBlogModalOpen(true);
  };

  const saveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      flash('err', 'Read-only local preview. Sign in on cPanel to save database changes.');
      return;
    }
    setSavingItem(true);
    const paragraphs = blogForm.contentText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
    const payload = {
      slug: blogForm.slug.trim() || slugify(blogForm.title),
      category: blogForm.category,
      title: blogForm.title.trim(),
      read_time: blogForm.readTime.trim() || '4 min read',
      updated_label: blogForm.updatedLabel.trim() || 'Exam Update',
      excerpt: blogForm.excerpt.trim(),
      content: paragraphs.length > 0 ? paragraphs : [blogForm.excerpt.trim()],
    };
    const res = await v2Api.adminSaveBlog(token, payload, editingBlogId ?? undefined);
    setSavingItem(false);
    if (!res.success) {
      flash('err', res.message || 'Could not save blog article.');
      return;
    }
    setBlogModalOpen(false);
    flash('ok', editingBlogId ? 'Article updated.' : 'New article published.');
    loadAllAdminData(token);
  };

  const deleteBlog = async (dbId?: number) => {
    if (!dbId || !token) {
      flash('err', 'Sign in on live cPanel backend to delete records.');
      return;
    }
    if (!window.confirm('Delete this exam update / blog guide?')) return;
    const res = await v2Api.adminDeleteBlog(token, dbId);
    if (!res.success) {
      flash('err', res.message || 'Failed to delete article.');
      return;
    }
    flash('ok', 'Article deleted.');
    loadAllAdminData(token);
  };

  if (authChecking) {
    return (
      <section className="min-h-[82vh] bg-[#0A1128] text-[#F7F5F0] pt-36 pb-20 flex items-center justify-center">
        <div className="inline-flex items-center gap-3 text-sm text-[#F7F5F0]/75">
          <Loader2 className="w-5 h-5 animate-spin text-[#F4B942]" />
          <span>Verifying admin session...</span>
        </div>
      </section>
    );
  }

  // --- PASSWORD-PROTECTED LOGIN GATE ---
  if (!token && !demoPreviewMode) {
    return (
      <section className="min-h-[86vh] bg-[#0A1128] text-[#F7F5F0] pt-36 pb-24 flex items-center justify-center relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-[#2EC4B6]/10 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full bg-[#F4B942]/10 blur-[120px]" />

        <div className="relative z-10 w-full max-w-md mx-5 rounded-3xl bg-[#121C3D]/85 backdrop-blur-xl border border-[#F7F5F0]/12 p-8 sm:p-10 shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-[#F4B942]/15 border border-[#F4B942]/35 flex items-center justify-center mb-5">
            <Lock className="w-5 h-5 text-[#F4B942]" />
          </div>

          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2EC4B6]">
            Vision Educational Consultancy • Delhi
          </span>
          <h1 className="font-heading text-3xl font-bold mt-2">Staff Admin Panel</h1>
          <p className="mt-2 text-sm text-[#F7F5F0]/70 leading-relaxed">
            Sign in to view counselling enquiries, career self-check leads, and manage courses,
            colleges, and exam updates.
          </p>

          <form onSubmit={handleLogin} noValidate className="mt-7 space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold text-[#F7F5F0]/80 mb-1.5">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@visioneducationalconsultancy.org"
                className="w-full rounded-xl bg-[#0A1128] border border-[#F7F5F0]/15 px-4 py-3 text-sm text-[#F7F5F0] placeholder:text-[#F7F5F0]/35 focus:border-[#F4B942]"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-xs font-semibold text-[#F7F5F0]/80 mb-1.5">
                Password
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                autoComplete="current-password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl bg-[#0A1128] border border-[#F7F5F0]/15 px-4 py-3 text-sm text-[#F7F5F0] placeholder:text-[#F7F5F0]/35 focus:border-[#F4B942]"
              />
            </div>

            {loginError && (
              <div
                role="alert"
                className="rounded-xl bg-red-500/15 border border-red-400/35 px-4 py-3 text-xs text-red-200 flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-300" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loginBusy}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#F4B942] hover:bg-[#FAD06C] text-[#0A1128] text-sm font-bold cursor-pointer disabled:opacity-60 transition-colors"
            >
              {loginBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
              <span>{loginBusy ? 'Signing In...' : 'Sign In to Admin Panel'}</span>
            </button>
          </form>

          {backendOfflineHint && (
            <div className="mt-5 pt-5 border-t border-[#F7F5F0]/10">
              <button
                type="button"
                onClick={enterLocalPreview}
                className="w-full px-4 py-2.5 rounded-full border border-[#2EC4B6]/40 bg-[#2EC4B6]/10 text-[#2EC4B6] text-xs font-semibold hover:bg-[#2EC4B6]/20 cursor-pointer"
              >
                Inspect Admin Layout (Local Read-Only Preview)
              </button>
            </div>
          )}

          <p className="mt-6 text-[11px] text-[#F7F5F0]/45 leading-relaxed">
            Protected by bcrypt password hashing and HS256 JWT tokens via PHP 8.2+ REST API.
            Create your admin credentials using <code className="text-[#F4B942]">cpanel_setup.php</code> on first deployment.
          </p>
        </div>
      </section>
    );
  }

  const tabs: { key: AdminTab; label: string; count: number; icon: React.ReactNode }[] = [
    { key: 'enquiries', label: 'Enquiries', count: enquiries.length, icon: <Inbox className="w-4 h-4" /> },
    { key: 'quiz', label: 'Quiz Leads', count: quizLeads.length, icon: <Compass className="w-4 h-4" /> },
    { key: 'courses', label: 'Courses', count: courses.length, icon: <BookOpen className="w-4 h-4" /> },
    { key: 'colleges', label: 'Colleges', count: colleges.length, icon: <Building2 className="w-4 h-4" /> },
    { key: 'blogs', label: 'Exam Updates', count: blogs.length, icon: <Newspaper className="w-4 h-4" /> },
  ];

  return (
    <section className="min-h-screen bg-[#F7F5F0] text-[#0A1128] pt-28 pb-20">
      {/* Top Dark Admin Bar */}
      <div className="bg-[#0A1128] text-[#F7F5F0] border-b border-[#F7F5F0]/10 py-8">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2EC4B6]">
                Protected CMS & Leads Desk
              </span>
              <h1 className="font-heading text-2xl sm:text-3xl font-bold mt-1">
                Vision Educational Consultancy — Admin
              </h1>
              <p className="text-xs text-[#F7F5F0]/65 mt-1">Signed in as {adminEmail}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {token && (
                <button
                  type="button"
                  onClick={() => loadAllAdminData(token)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-xs font-semibold hover:border-[#F4B942] cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-red-500/25 text-xs font-semibold cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-7">
            <div className="rounded-2xl bg-[#121C3D]/90 border border-[#F7F5F0]/10 p-4">
              <div className="text-[11px] uppercase tracking-wider text-[#F7F5F0]/60">Total Enquiries</div>
              <div className="font-heading text-2xl font-bold text-[#F4B942] mt-1">{stats.enquiries_total}</div>
            </div>
            <div className="rounded-2xl bg-[#121C3D]/90 border border-[#F7F5F0]/10 p-4">
              <div className="text-[11px] uppercase tracking-wider text-[#F7F5F0]/60">New Unread</div>
              <div className="font-heading text-2xl font-bold text-[#2EC4B6] mt-1">{stats.enquiries_new}</div>
            </div>
            <div className="rounded-2xl bg-[#121C3D]/90 border border-[#F7F5F0]/10 p-4">
              <div className="text-[11px] uppercase tracking-wider text-[#F7F5F0]/60">Career Quiz Leads</div>
              <div className="font-heading text-2xl font-bold text-[#F7F5F0] mt-1">{stats.quiz_leads_total}</div>
            </div>
            <div className="rounded-2xl bg-[#121C3D]/90 border border-[#F7F5F0]/10 p-4">
              <div className="text-[11px] uppercase tracking-wider text-[#F7F5F0]/60">Courses / Colleges</div>
              <div className="font-heading text-2xl font-bold text-[#F7F5F0] mt-1">
                {courses.length} / {colleges.length}
              </div>
            </div>
            <div className="rounded-2xl bg-[#121C3D]/90 border border-[#F7F5F0]/10 p-4 col-span-2 md:col-span-1">
              <div className="text-[11px] uppercase tracking-wider text-[#F7F5F0]/60">Exam Guides</div>
              <div className="font-heading text-2xl font-bold text-[#F7F5F0] mt-1">{blogs.length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Admin Workspace */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 mt-8">
        {demoPreviewMode && (
          <div className="mb-6 rounded-2xl bg-amber-50 border border-amber-300 px-5 py-3.5 text-xs text-amber-900 flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-700" />
            <span>
              <strong>Local Preview Mode:</strong> Showing seeded Courses, Colleges, and Exam Updates.
              Upload the cPanel ZIP and run <code>cpanel_setup.php</code> to enable live MySQL writes and incoming lead notifications.
            </span>
          </div>
        )}

        {toast && (
          <div
            role="status"
            className={`mb-6 rounded-2xl px-5 py-3.5 text-xs font-semibold flex items-center gap-2 border ${
              toast.type === 'ok'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-800'
            }`}
          >
            {toast.type === 'ok' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            <span>{toast.text}</span>
          </div>
        )}

        {/* Tab Bar */}
        <div className="flex flex-wrap gap-2 mb-7">
          {tabs.map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold cursor-pointer border transition-all ${
                  active
                    ? 'bg-[#0A1128] text-[#F4B942] border-[#0A1128]'
                    : 'bg-white text-[#0A1128]/80 border-[#0A1128]/12 hover:border-[#0A1128]/35'
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] ${
                    active ? 'bg-[#F4B942]/20 text-[#F4B942]' : 'bg-[#F7F5F0] text-slate-600'
                  }`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: ENQUIRIES */}
        {tab === 'enquiries' && (
          <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="font-heading text-xl font-bold">Counselling Enquiries Inbox</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Includes verified consent and mandatory parent consent flags for students under 18.
                </p>
              </div>
              {token && (
                <button
                  type="button"
                  onClick={() =>
                    v2Api.adminExportCsv(token, '/admin/enquiries/export', 'vision-enquiries.csv')
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A1128] text-[#F4B942] text-xs font-bold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              )}
            </div>

            {enquiries.length === 0 ? (
              <div className="py-12 text-center text-sm text-slate-500">
                No counselling enquiries recorded yet.
              </div>
            ) : (
              <div className="space-y-4">
                {enquiries.map((lead) => (
                  <div
                    key={lead.id}
                    className="rounded-2xl bg-[#F7F5F0] border border-[#0A1128]/10 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#0F766E]">
                          {lead.reference_id}
                        </span>
                        <span className="font-heading font-bold text-base">{lead.full_name}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#0A1128]/10 text-[11px] font-semibold">
                          {lead.student_stage}
                        </span>
                        {lead.is_under_18 && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#2EC4B6]/20 text-[#0F766E] text-[11px] font-bold">
                            Under-18 • Parent: {lead.parent_name || 'Provided'}{' '}
                            {lead.parent_consent_confirmed ? '✓' : '⚠'}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-700">
                        <strong>Phone:</strong> {lead.phone}
                        {lead.email ? ` • Email: ${lead.email}` : ''} • <strong>Interest:</strong>{' '}
                        {lead.interest_area}
                      </p>
                      {lead.message && (
                        <p className="text-xs text-slate-600 bg-white rounded-xl p-3 border border-[#0A1128]/8">
                          {lead.message}
                        </p>
                      )}
                      <p className="text-[11px] text-slate-500">
                        Source: {lead.source} • Submitted: {lead.created_at}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <label htmlFor={`st-${lead.id}`} className="sr-only">
                        Lead status
                      </label>
                      <select
                        id={`st-${lead.id}`}
                        value={lead.status}
                        onChange={(e) =>
                          handleStatusChange(lead.id, e.target.value as EnquiryRow['status'])
                        }
                        className="rounded-full bg-white border border-[#0A1128]/15 px-3.5 py-2 text-xs font-bold text-[#0A1128] cursor-pointer"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="scheduled">Session Scheduled</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CAREER QUIZ LEADS */}
        {tab === 'quiz' && (
          <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="font-heading text-xl font-bold">Career Self-Check Leads</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Indicative interest & aptitude scores submitted with counsellor review requests.
                </p>
              </div>
              {token && (
                <button
                  type="button"
                  onClick={() =>
                    v2Api.adminExportCsv(token, '/admin/quiz-leads/export', 'vision-quiz-leads.csv')
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A1128] text-[#F4B942] text-xs font-bold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              )}
            </div>

            {quizLeads.length === 0 ? (
              <div className="py-12 text-center text-sm text-slate-500">
                No career self-check leads submitted yet.
              </div>
            ) : (
              <div className="space-y-4">
                {quizLeads.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-2xl bg-[#F7F5F0] border border-[#0A1128]/10 p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#B87C0E]">
                          {q.report_code}
                        </span>
                        <span className="font-heading font-bold text-base">{q.full_name}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white text-[11px] font-semibold">
                          {q.student_stage}
                        </span>
                        {q.is_under_18 && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#2EC4B6]/20 text-[#0F766E] text-[11px] font-bold">
                            Under-18 • Parent: {q.parent_name || 'Provided'} ✓
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-500">{q.created_at}</span>
                    </div>

                    <p className="text-xs text-slate-700">
                      <strong>Phone:</strong> {q.phone}
                      {q.email ? ` • Email: ${q.email}` : ''}
                    </p>

                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Top 3 Suggested Streams:
                      </span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {(q.top_streams || []).map((stream, i) => (
                          <span
                            key={stream}
                            className="px-2.5 py-1 rounded-lg bg-[#0A1128] text-[#F4B942] text-xs font-semibold"
                          >
                            #{i + 1} {stream}
                          </span>
                        ))}
                      </div>
                    </div>

                    {q.scores && (
                      <div className="flex flex-wrap gap-2 text-[11px]">
                        {Object.entries(q.scores).map(([dim, val]) => (
                          <span
                            key={dim}
                            className="px-2.5 py-1 rounded-lg bg-white border border-[#0A1128]/10 font-semibold"
                          >
                            {dim}: {val}%
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: COURSES CRUD */}
        {tab === 'courses' && (
          <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="font-heading text-xl font-bold">Courses & Admissions Explorer</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Changes here update the live `/courses` explorer immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewCourse}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0A1128] text-[#F4B942] text-xs font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Course</span>
              </button>
            </div>

            <div className="space-y-3">
              {courses.map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl bg-[#F7F5F0] border border-[#0A1128]/10 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0A1128] text-[#F4B942] text-[11px] font-semibold">
                        {c.category}
                      </span>
                      <span className="text-xs font-semibold text-[#0F766E]">{c.duration}</span>
                    </div>
                    <h3 className="font-heading font-bold text-base mt-1">{c.title}</h3>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{c.eligibility}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditCourse(c)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white border border-[#0A1128]/15 text-xs font-semibold hover:border-[#0A1128] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCourse(c.dbId)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-red-50 border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: COLLEGES CRUD */}
        {tab === 'colleges' && (
          <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="font-heading text-xl font-bold">Colleges Reference Directory</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Manage searchable institution listings shown on `/colleges`.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewCollege}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0A1128] text-[#F4B942] text-xs font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add College</span>
              </button>
            </div>

            <div className="space-y-3">
              {colleges.map((col) => (
                <div
                  key={col.id}
                  className="rounded-2xl bg-[#F7F5F0] border border-[#0A1128]/10 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0A1128] text-[#F4B942] text-[11px] font-semibold">
                        {col.courseCategory}
                      </span>
                      <span className="text-xs font-semibold text-[#0F766E]">
                        {col.city}, {col.state}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-base mt-1">{col.name}</h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {col.institutionType} • {col.recognition}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditCollege(col)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white border border-[#0A1128]/15 text-xs font-semibold hover:border-[#0A1128] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCollege(col.dbId)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-red-50 border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: BLOGS CRUD */}
        {tab === 'blogs' && (
          <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="font-heading text-xl font-bold">Blog & Exam Updates</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Publish or edit counselling guides and exam notifications on `/blog`.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewBlog}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0A1128] text-[#F4B942] text-xs font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>New Guide</span>
              </button>
            </div>

            <div className="space-y-3">
              {blogs.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl bg-[#F7F5F0] border border-[#0A1128]/10 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0A1128] text-[#F4B942] text-[11px] font-semibold">
                        {b.category}
                      </span>
                      <span className="text-xs text-slate-500">
                        {b.readTime} • {b.updatedLabel}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-base mt-1">{b.title}</h3>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{b.excerpt}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditBlog(b)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white border border-[#0A1128]/15 text-xs font-semibold hover:border-[#0A1128] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteBlog(b.dbId)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-red-50 border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* MODAL: COURSE EDITOR */}
      {courseModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#0A1128]/75 backdrop-blur-sm"
        >
          <form
            onSubmit={saveCourse}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white p-7 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-xl font-bold">
                {editingCourseId ? 'Edit Course' : 'Add New Course'}
              </h3>
              <button
                type="button"
                onClick={() => setCourseModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F7F5F0] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Course Title *</label>
                <input
                  required
                  value={courseForm.title}
                  onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Category *</label>
                <select
                  value={courseForm.category}
                  onChange={(e) =>
                    setCourseForm({ ...courseForm, category: e.target.value as CourseCategory })
                  }
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                >
                  {VALID_COURSE_CATS.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Degree Tag *</label>
                <input
                  required
                  placeholder="e.g., Undergraduate Medical"
                  value={courseForm.degreeTag}
                  onChange={(e) => setCourseForm({ ...courseForm, degreeTag: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Duration *</label>
                <input
                  required
                  placeholder="e.g., 4 Years (8 Semesters)"
                  value={courseForm.duration}
                  onChange={(e) => setCourseForm({ ...courseForm, duration: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Eligibility *</label>
              <textarea
                required
                rows={2}
                value={courseForm.eligibility}
                onChange={(e) => setCourseForm({ ...courseForm, eligibility: e.target.value })}
                className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Entrance Exams (comma-separated) *
                </label>
                <input
                  required
                  placeholder="NEET UG, CUET"
                  value={courseForm.entranceExams}
                  onChange={(e) => setCourseForm({ ...courseForm, entranceExams: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Career Options (comma-separated) *
                </label>
                <input
                  required
                  placeholder="Software Engineer, Product Analyst"
                  value={courseForm.careerOptions}
                  onChange={(e) => setCourseForm({ ...courseForm, careerOptions: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Summary *</label>
              <textarea
                required
                rows={2}
                value={courseForm.summary}
                onChange={(e) => setCourseForm({ ...courseForm, summary: e.target.value })}
                className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCourseModalOpen(false)}
                className="px-5 py-2.5 rounded-full border border-[#0A1128]/15 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingItem}
                className="px-6 py-2.5 rounded-full bg-[#0A1128] text-[#F4B942] text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                {savingItem ? 'Saving...' : 'Save Course'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: COLLEGE EDITOR */}
      {collegeModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#0A1128]/75 backdrop-blur-sm"
        >
          <form
            onSubmit={saveCollege}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white p-7 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-xl font-bold">
                {editingCollegeId ? 'Edit College' : 'Add New College'}
              </h3>
              <button
                type="button"
                onClick={() => setCollegeModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F7F5F0] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1">Institution Name *</label>
                <input
                  required
                  value={collegeForm.name}
                  onChange={(e) => setCollegeForm({ ...collegeForm, name: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Course Category *</label>
                <select
                  value={collegeForm.courseCategory}
                  onChange={(e) =>
                    setCollegeForm({
                      ...collegeForm,
                      courseCategory: e.target.value as CourseCategory,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                >
                  {VALID_COURSE_CATS.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">City *</label>
                <input
                  required
                  value={collegeForm.city}
                  onChange={(e) => setCollegeForm({ ...collegeForm, city: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">State / Region *</label>
                <input
                  required
                  value={collegeForm.state}
                  onChange={(e) => setCollegeForm({ ...collegeForm, state: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Institution Type *</label>
                <input
                  required
                  placeholder="e.g., Central Public University"
                  value={collegeForm.institutionType}
                  onChange={(e) =>
                    setCollegeForm({ ...collegeForm, institutionType: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Recognition *</label>
                <input
                  required
                  placeholder="e.g., UGC / NMC / AICTE Recognized"
                  value={collegeForm.recognition}
                  onChange={(e) => setCollegeForm({ ...collegeForm, recognition: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Exams Accepted (comma-separated) *
                </label>
                <input
                  required
                  placeholder="NEET UG, CUET"
                  value={collegeForm.examsAccepted}
                  onChange={(e) => setCollegeForm({ ...collegeForm, examsAccepted: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Objective Overview *</label>
              <textarea
                required
                rows={3}
                value={collegeForm.overview}
                onChange={(e) => setCollegeForm({ ...collegeForm, overview: e.target.value })}
                className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCollegeModalOpen(false)}
                className="px-5 py-2.5 rounded-full border border-[#0A1128]/15 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingItem}
                className="px-6 py-2.5 rounded-full bg-[#0A1128] text-[#F4B942] text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                {savingItem ? 'Saving...' : 'Save College'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: BLOG EDITOR */}
      {blogModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#0A1128]/75 backdrop-blur-sm"
        >
          <form
            onSubmit={saveBlog}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white p-7 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-xl font-bold">
                {editingBlogId ? 'Edit Exam Update / Guide' : 'Publish New Guide'}
              </h3>
              <button
                type="button"
                onClick={() => setBlogModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F7F5F0] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1">Article Title *</label>
                <input
                  required
                  value={blogForm.title}
                  onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Category *</label>
                <select
                  value={blogForm.category}
                  onChange={(e) =>
                    setBlogForm({
                      ...blogForm,
                      category: e.target.value as BlogPostItem['category'],
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                >
                  {VALID_BLOG_CATS.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Read Time *</label>
                <input
                  required
                  placeholder="5 min read"
                  value={blogForm.readTime}
                  onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1">Badge Label *</label>
                <input
                  required
                  placeholder="e.g., Admission Guide / Exam & Process Update"
                  value={blogForm.updatedLabel}
                  onChange={(e) => setBlogForm({ ...blogForm, updatedLabel: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Short Excerpt *</label>
              <textarea
                required
                rows={2}
                value={blogForm.excerpt}
                onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Full Guide Body (separate paragraphs with a blank line) *
              </label>
              <textarea
                required
                rows={6}
                value={blogForm.contentText}
                onChange={(e) => setBlogForm({ ...blogForm, contentText: e.target.value })}
                className="w-full rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setBlogModalOpen(false)}
                className="px-5 py-2.5 rounded-full border border-[#0A1128]/15 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingItem}
                className="px-6 py-2.5 rounded-full bg-[#0A1128] text-[#F4B942] text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                {savingItem ? 'Publishing...' : 'Save Article'}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};
