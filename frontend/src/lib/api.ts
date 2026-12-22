export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '') || '/api/v1';

export interface EnquiryPayload {
  full_name: string;
  phone: string;
  email?: string;
  student_stage: string;
  interest_area: string;
  message?: string;
  is_under_18: boolean;
  consent_confirmed: boolean;
  parent_consent_confirmed: boolean;
  parent_name?: string;
  company_website?: string; // honeypot
  form_started_at: number; // anti-bot timing
  source?: string;
}

export interface QuizLeadPayload {
  full_name: string;
  phone: string;
  email?: string;
  student_stage: string;
  scores: Record<string, number>;
  top_streams: string[];
  is_under_18: boolean;
  consent_confirmed: boolean;
  parent_consent_confirmed: boolean;
  parent_name?: string;
  wants_counselling: boolean;
  company_website?: string;
  form_started_at: number;
}

export interface ApiResult<T = Record<string, unknown>> {
  success: boolean;
  message?: string;
  offlineFallback?: boolean;
  data?: T;
  [key: string]: unknown;
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null,
): Promise<ApiResult<T>> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
    const text = await res.text();
    let parsed: ApiResult<T>;
    try {
      parsed = JSON.parse(text);
    } catch {
      return {
        success: false,
        offlineFallback: true,
        message: 'Static preview mode — connect PHP backend on cPanel to persist leads.',
      };
    }
    if (!res.ok) {
      return {
        ...parsed,
        success: false,
        message: parsed.message || `Request failed (${res.status})`,
      };
    }
    return parsed;
  } catch {
    return {
      success: false,
      offlineFallback: true,
      message: 'Local preview mode — form validated and logged locally.',
    };
  }
}

export const v2Api = {
  health: () => request('/health'),
  getCourses: () => request('/courses'),
  getColleges: () => request('/colleges'),
  getBlogs: () => request('/blogs'),

  submitEnquiry: (payload: EnquiryPayload) =>
    request('/enquiries', { method: 'POST', body: JSON.stringify(payload) }),

  submitQuizLead: (payload: QuizLeadPayload) =>
    request('/quiz-leads', { method: 'POST', body: JSON.stringify(payload) }),

  adminLogin: (email: string, password: string) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  adminMe: (token: string) => request('/auth/me', { method: 'GET' }, token),

  adminDashboard: (token: string) => request('/admin/dashboard', { method: 'GET' }, token),
  adminEnquiries: (token: string) => request('/admin/enquiries', { method: 'GET' }, token),
  adminUpdateEnquiry: (token: string, id: number, status: string) =>
    request(`/admin/enquiries/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }, token),
  adminQuizLeads: (token: string) => request('/admin/quiz-leads', { method: 'GET' }, token),
  adminExportCsv: async (token: string, path: string, filename: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API_BASE}${path}`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return false;
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      return true;
    } catch {
      return false;
    }
  },

  adminSaveCourse: (token: string, payload: Record<string, unknown>, id?: number) =>
    request(
      id ? `/admin/courses/${id}` : '/admin/courses',
      { method: id ? 'PUT' : 'POST', body: JSON.stringify(payload) },
      token,
    ),
  adminDeleteCourse: (token: string, id: number) =>
    request(`/admin/courses/${id}`, { method: 'DELETE' }, token),

  adminSaveCollege: (token: string, payload: Record<string, unknown>, id?: number) =>
    request(
      id ? `/admin/colleges/${id}` : '/admin/colleges',
      { method: id ? 'PUT' : 'POST', body: JSON.stringify(payload) },
      token,
    ),
  adminDeleteCollege: (token: string, id: number) =>
    request(`/admin/colleges/${id}`, { method: 'DELETE' }, token),

  adminSaveBlog: (token: string, payload: Record<string, unknown>, id?: number) =>
    request(
      id ? `/admin/blogs/${id}` : '/admin/blogs',
      { method: id ? 'PUT' : 'POST', body: JSON.stringify(payload) },
      token,
    ),
  adminDeleteBlog: (token: string, id: number) =>
    request(`/admin/blogs/${id}`, { method: 'DELETE' }, token),
};
