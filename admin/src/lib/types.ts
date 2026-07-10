export type UserRole = 'super_admin' | 'panchayat_admin';

export type GpStatus = 'active' | 'pending' | 'suspended' | 'onboarding';
export type ComplaintStatus = 'pending' | 'in_progress' | 'resolved' | 'rejected';
export type DocumentStatus = 'pending' | 'processing' | 'approved' | 'rejected';
export type CitizenStatus = 'active' | 'pending' | 'suspended';

export interface Panchayat {
  id: string;
  name: string;           // English
  nameMr: string;         // Marathi
  taluka: string;
  district: string;
  gpCode: string;
  status: GpStatus;
  theme: string;
  adminName: string;
  adminMobile: string;
  adminEmail: string;
  totalCitizens: number;
  pendingComplaints: number;
  pendingDocuments: number;
  createdAt: string;
  logo?: string;
}

export interface Citizen {
  id: string;
  gpId: string;
  name: string;
  mobile: string;
  village: string;
  ward: string;
  status: CitizenStatus;
  registeredAt: string;
}

export interface Complaint {
  id: string;
  number: string;
  gpId: string;
  citizenName: string;
  citizenMobile: string;
  category: string;
  description: string;
  status: ComplaintStatus;
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentRequest {
  id: string;
  number: string;
  gpId: string;
  citizenName: string;
  citizenMobile: string;
  service: string;
  status: DocumentStatus;
  fee: number;
  paidAt?: string;
  approvedAt?: string;
  createdAt: string;
}

export interface Notice {
  id: string;
  gpId: string;
  title: string;
  body: string;
  category: string;
  publishedAt: string;
  isPublished: boolean;
  scheduledFor?: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  gpId?: string;
  gpName?: string;
  avatar?: string;
}
