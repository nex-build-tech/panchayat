// ─── API Envelope ─────────────────────────────────────────────

export interface ApiMeta {
  timestamp: string;
  version: string;
}

export interface ApiResponse<T> {
  success: true;
  message: string;
  data: T;
  meta: ApiMeta;
}

export interface PaginationInfo {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface PaginatedResponse<T> {
  success: true;
  message: string;
  data: T[];
  pagination: PaginationInfo;
  meta: ApiMeta;
}

export interface ApiError {
  success: false;
  message: string;
  error?: {
    code: string;
    details?: unknown;
  };
  meta: ApiMeta;
}

// ─── Auth ─────────────────────────────────────────────────────

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'super_admin' | 'gp_admin';
  panchayatId?: number;
  panchayatName?: string;
  avatar?: string | null;
}

export interface AuthResponse {
  token?: string;
  accessToken?: string;
  refreshToken: string;
  user: User;
}

// ─── Complaints ───────────────────────────────────────────────

export interface Complaint {
  id: number;
  citizen_id: number;
  panchayat_id: number;
  category: string;
  description: string;
  photo_url: string | null;
  location: string;
  latitude: number | null;
  longitude: number | null;
  reference_no: string;
  status: 'open' | 'in_progress' | 'resolved' | 'rejected';
  remark: string | null;
  citizen_name: string;
  citizen_mobile: string;
  panchayat_name: string;
  created_at: string;
  updated_at: string;
}

// ─── Certificates ─────────────────────────────────────────────

export interface Certificate {
  id: number;
  citizen_id: number;
  panchayat_id: number;
  type: string;
  applicant_name: string;
  details: Record<string, unknown>;
  reference_no: string;
  status: 'pending' | 'under_review' | 'approved' | 'rejected' | 'ready';
  remark: string | null;
  pdf_url: string | null;
  citizen_name: string;
  panchayat_name: string;
  created_at: string;
  updated_at: string;
}

// ─── Notices ──────────────────────────────────────────────────

export interface Notice {
  id: number;
  panchayat_id: number;
  title: string;
  body: string;
  type: 'general' | 'urgent' | 'tender' | 'meeting';
  is_pinned: boolean;
  created_by: number;
  panchayat_name: string;
  created_at: string;
}

// ─── Schemes ──────────────────────────────────────────────────

export interface Scheme {
  id: number;
  name: string;
  description: string;
  eligibility: string;
  benefits: string;
  documents_required: string;
  department: string;
  type: string;
  panchayat_id: number | null;
  is_active: boolean;
  created_at: string;
}

// ─── Water Bills ──────────────────────────────────────────────

export interface WaterBill {
  id: number;
  citizen_id: number;
  panchayat_id: number;
  citizen_name: string;
  month: number;
  year: number;
  amount: number;
  paid: boolean;
  payment_date: string | null;
  payment_ref: string | null;
  receipt_no: string | null;
  order_id: string | null;
  created_at: string;
}

// ─── Panchayats ───────────────────────────────────────────────

export interface Panchayat {
  id: number;
  name: string;
  district: string;
  taluka: string;
  state: string;
  population: number;
  area: string;
  pin_code: string;
  address: string;
  sarpanch_name: string;
  contact: string;
  email: string;
  citizen_count?: number;
  open_complaints?: number;
  created_at: string;
}

export interface PanchayatStats {
  total_citizens: number;
  total_complaints: number;
  resolved_complaints: number;
  total_notices: number;
  total_collected: number;
}

// ─── Citizens ─────────────────────────────────────────────────

export interface Citizen {
  id: number;
  name: string;
  mobile: string;
  email: string | null;
  aadhar_number: string;
  panchayat_id: number;
  panchayat_name: string;
  address: string;
  status: string;
  created_at: string;
}

// ─── Admin Users ──────────────────────────────────────────────

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: 'super_admin' | 'gp_admin';
  panchayat_id: number | null;
  panchayatName: string | null;
  is_active: boolean;
  created_at: string;
}

// ─── Dashboard ────────────────────────────────────────────────

export interface DashboardStats {
  totalPanchayats: number;
  totalCitizens: number;
  totalComplaints: number;
  openComplaints: number;
  resolvedComplaints: number;
  totalCertificates: number;
  pendingCertificates: number;
  totalNotices: number;
  totalRevenue: number;
  monthlyRevenue: number;
  monthlyData?: MonthlyData[];
  categoryData?: { category: string; count: number }[];
}

export interface MonthlyData {
  month: string;
  complaints: number;
  certificates: number;
  revenue: number;
}

// ─── Gram Sabha ───────────────────────────────────────────────

export interface GramSabhaMeeting {
  id: number;
  panchayat_id: number;
  panchayat_name: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  agenda: string;
  status: string;
  attendees_count: number;
  created_at: string;
}
