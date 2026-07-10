import type { Panchayat, Citizen, Complaint, DocumentRequest, Notice, AdminUser } from './types';

export const MOCK_PANCHAYATS: Panchayat[] = [
  {
    id: 'gp001',
    name: 'Nerle',
    nameMr: 'नेर्ले',
    taluka: 'Valva-Islampur',
    district: 'Sangli',
    gpCode: 'MH-SNG-VLV-001',
    status: 'active',
    theme: 'nerleGreen',
    adminName: 'Ramesh Patil',
    adminMobile: '9876543210',
    adminEmail: 'admin@nerle.gram.gov.in',
    totalCitizens: 842,
    pendingComplaints: 7,
    pendingDocuments: 12,
    createdAt: '2026-01-15',
  },
  {
    id: 'gp002',
    name: 'Kole',
    nameMr: 'कोळे',
    taluka: 'Valva-Islampur',
    district: 'Sangli',
    gpCode: 'MH-SNG-VLV-002',
    status: 'active',
    theme: 'koleWine',
    adminName: 'Sunita Desai',
    adminMobile: '9765432109',
    adminEmail: 'admin@kole.gram.gov.in',
    totalCitizens: 634,
    pendingComplaints: 4,
    pendingDocuments: 8,
    createdAt: '2026-02-10',
  },
  {
    id: 'gp003',
    name: 'Yewalewadi',
    nameMr: 'येवलेवाडी',
    taluka: 'Valva-Islampur',
    district: 'Sangli',
    gpCode: 'MH-SNG-VLV-003',
    status: 'active',
    theme: 'yewalewadiBlueTeal',
    adminName: 'Ganesh Shinde',
    adminMobile: '9654321098',
    adminEmail: 'admin@yewalewadi.gram.gov.in',
    totalCitizens: 519,
    pendingComplaints: 3,
    pendingDocuments: 5,
    createdAt: '2026-03-01',
  },
  {
    id: 'gp004',
    name: 'Amboli',
    nameMr: 'आंबोली',
    taluka: 'Sawantwadi',
    district: 'Sindhudurg',
    gpCode: 'MH-SIN-SWT-001',
    status: 'pending',
    theme: 'forestGreen',
    adminName: 'Priya Naik',
    adminMobile: '9543210987',
    adminEmail: 'admin@amboli.gram.gov.in',
    totalCitizens: 0,
    pendingComplaints: 0,
    pendingDocuments: 0,
    createdAt: '2026-06-28',
  },
  {
    id: 'gp005',
    name: 'Panhala',
    nameMr: 'पन्हाळा',
    taluka: 'Panhala',
    district: 'Kolhapur',
    gpCode: 'MH-KLP-PNH-001',
    status: 'onboarding',
    theme: 'royalPurple',
    adminName: 'Vijay More',
    adminMobile: '9432109876',
    adminEmail: 'admin@panhala.gram.gov.in',
    totalCitizens: 0,
    pendingComplaints: 0,
    pendingDocuments: 0,
    createdAt: '2026-07-01',
  },
];

export const MOCK_CITIZENS: Citizen[] = [
  { id: 'c001', gpId: 'gp001', name: 'Anil Patil', mobile: '9876500001', village: 'नेर्ले', ward: 'वार्ड १', status: 'active',  registeredAt: '2026-05-10' },
  { id: 'c002', gpId: 'gp001', name: 'Savita More', mobile: '9876500002', village: 'नेर्ले', ward: 'वार्ड २', status: 'active',  registeredAt: '2026-05-12' },
  { id: 'c003', gpId: 'gp001', name: 'Raju Shinde', mobile: '9876500003', village: 'नेर्ले', ward: 'वार्ड १', status: 'pending', registeredAt: '2026-07-02' },
  { id: 'c004', gpId: 'gp001', name: 'Meena Kamble', mobile: '9876500004', village: 'नेर्ले', ward: 'वार्ड ३', status: 'active',  registeredAt: '2026-05-20' },
  { id: 'c005', gpId: 'gp001', name: 'Suresh Jadhav', mobile: '9876500005', village: 'नेर्ले', ward: 'वार्ड २', status: 'pending', registeredAt: '2026-07-03' },
];

export const MOCK_COMPLAINTS: Complaint[] = [
  { id: 'comp001', number: 'CMP-2026-0089', gpId: 'gp001', citizenName: 'Anil Patil', citizenMobile: '9876500001', category: 'Water Supply', description: 'Main pipe broken on Ward 1 road causing water wastage', status: 'in_progress', assignedTo: 'Water Dept.', createdAt: '2026-06-28', updatedAt: '2026-06-30' },
  { id: 'comp002', number: 'CMP-2026-0090', gpId: 'gp001', citizenName: 'Savita More', citizenMobile: '9876500002', category: 'Road Repair', description: 'Pothole near school gate is dangerous for children', status: 'pending', createdAt: '2026-07-01', updatedAt: '2026-07-01' },
  { id: 'comp003', number: 'CMP-2026-0091', gpId: 'gp001', citizenName: 'Raju Shinde', citizenMobile: '9876500003', category: 'Street Light', description: 'Street light not working for 3 days in Ward 2', status: 'pending', createdAt: '2026-07-02', updatedAt: '2026-07-02' },
  { id: 'comp004', number: 'CMP-2026-0085', gpId: 'gp001', citizenName: 'Meena Kamble', citizenMobile: '9876500004', category: 'Garbage', description: 'Garbage not collected for 5 days', status: 'resolved', assignedTo: 'Sanitation Dept.', createdAt: '2026-06-20', updatedAt: '2026-06-25' },
];

export const MOCK_DOCUMENTS: DocumentRequest[] = [
  { id: 'doc001', number: 'GP-2026-0042', gpId: 'gp001', citizenName: 'Anil Patil', citizenMobile: '9876500001', service: 'Birth Certificate', status: 'approved', fee: 50, paidAt: '2026-06-15', approvedAt: '2026-06-16', createdAt: '2026-06-14' },
  { id: 'doc002', number: 'GP-2026-0043', gpId: 'gp001', citizenName: 'Savita More', citizenMobile: '9876500002', service: 'Income Certificate', status: 'processing', fee: 30, paidAt: '2026-06-28', createdAt: '2026-06-27' },
  { id: 'doc003', number: 'GP-2026-0044', gpId: 'gp001', citizenName: 'Raju Shinde', citizenMobile: '9876500003', service: 'Residence Certificate', status: 'pending', fee: 30, createdAt: '2026-07-02' },
  { id: 'doc004', number: 'GP-2026-0045', gpId: 'gp001', citizenName: 'Meena Kamble', citizenMobile: '9876500004', service: 'Death Certificate', status: 'pending', fee: 50, createdAt: '2026-07-03' },
];

export const MOCK_NOTICES: Notice[] = [
  { id: 'n001', gpId: 'gp001', title: 'Water Supply Disruption', body: 'Water supply will be disrupted on July 5 from 9am-5pm due to pipeline maintenance.', category: 'Water', publishedAt: '2026-07-01', isPublished: true },
  { id: 'n002', gpId: 'gp001', title: 'Gram Sabha Meeting', body: 'Monthly Gram Sabha will be held on July 10 at the Panchayat office at 10am.', category: 'Meeting', publishedAt: '2026-07-02', isPublished: true },
  { id: 'n003', gpId: 'gp001', title: 'PM Kisan Yojana Registration', body: 'Eligible farmers can register for PM Kisan Samman Nidhi. Bring Aadhaar and land documents.', category: 'Scheme', publishedAt: '', isPublished: false, scheduledFor: '2026-07-10' },
];

export const MOCK_ADMIN_USER: AdminUser = {
  id: 'admin001',
  name: 'Suresh Kulkarni',
  email: 'super@gramtech.in',
  role: 'super_admin',
};

export const MOCK_GP_ADMIN: AdminUser = {
  id: 'gpadmin001',
  name: 'Ramesh Patil',
  email: 'admin@nerle.gram.gov.in',
  role: 'panchayat_admin',
  gpId: 'gp001',
  gpName: 'Nerle Gram Panchayat',
};

export const PLATFORM_STATS = {
  totalGPs: 5,
  activeGPs: 3,
  totalCitizens: 1995,
  pendingComplaints: 14,
  pendingDocuments: 25,
  documentsIssued: 142,
  revenueThisMonth: 12450,
  growthPercent: 18,
};

export const GP_THEMES = [
  { key: 'nerleGreen',          label: 'Nerle Green',     emoji: '🌾', primary: '#33691e', accent: '#e65100' },
  { key: 'koleWine',            label: 'Kole Wine',       emoji: '🍇', primary: '#880e4f', accent: '#f9a825' },
  { key: 'yewalewadiBlueTeal',  label: 'River Blue',      emoji: '💧', primary: '#01579b', accent: '#43a047' },
  { key: 'forestGreen',         label: 'Forest Green',    emoji: '🌿', primary: '#0F4C35', accent: '#FFB300' },
  { key: 'oceanBlue',           label: 'Ocean Blue',      emoji: '🌊', primary: '#1a56a8', accent: '#00c6ae' },
  { key: 'royalPurple',         label: 'Royal Purple',    emoji: '👑', primary: '#6d28d9', accent: '#ec4899' },
  { key: 'saffronGold',         label: 'Saffron Gold',    emoji: '✨', primary: '#b45309', accent: '#dc2626' },
  { key: 'crimsonRed',          label: 'Crimson Red',     emoji: '🔴', primary: '#b91c1c', accent: '#f97316' },
  { key: 'midnightTeal',        label: 'Midnight Teal',   emoji: '🌙', primary: '#0f766e', accent: '#7c3aed' },
];
