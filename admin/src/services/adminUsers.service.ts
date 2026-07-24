import { useAuthStore } from '@/store/authStore';
import { SEEDED_CITIZENS } from './citizens.service';
import type { ApiResponse, PaginatedResponse, AdminUser } from '@/@types/api';

export const list = async (
  params?: { search?: string; role?: string; page?: number; limit?: number }
): Promise<PaginatedResponse<AdminUser>> => {
  const user = useAuthStore.getState().user;
  const isSuperAdmin = user?.role === 'super_admin';
  const targetPanchayatId = user?.panchayatId || 1;

  // Filter SEEDED_CITIZENS for admin/officer users
  let list = SEEDED_CITIZENS.filter(c => c.role === 'admin' || c.role === 'officer');

  // Filter by panchayat if not super admin
  if (!isSuperAdmin) {
    list = list.filter(c => c.panchayat_id === targetPanchayatId);
  }

  // Filter by search
  if (params?.search) {
    const q = params.search.toLowerCase();
    list = list.filter(c => c.name.toLowerCase().includes(q) || c.mobile.includes(q));
  }

  // Map to AdminUser
  const users: AdminUser[] = list.map((c: any) => ({
    id: c.id,
    panchayat_id: c.panchayat_id,
    name: c.name,
    email: `${c.role === 'admin' ? 'superadmin' : 'gpadmin'}_${c.id}@grampanchayat.gov.in`,
    role: (c.role === 'admin' ? 'super_admin' : 'gp_admin') as 'super_admin' | 'gp_admin',
    is_active: c.status === 'active' || c.status === undefined,
    panchayatName: c.panchayat_name || "Nerle Gram Panchayat",
    created_at: new Date().toISOString()
  }));

  return {
    success: true,
    message: "Admin users fetched successfully",
    data: users,
    pagination: {
      total: users.length,
      page: params?.page || 1,
      limit: params?.limit || 10,
      pages: Math.ceil(users.length / (params?.limit || 10))
    },
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const getById = async (id: number): Promise<ApiResponse<AdminUser>> => {
  const found = SEEDED_CITIZENS.find(c => c.id === id);
  if (!found) {
    throw new Error("Admin user not found");
  }
  const u = found;
  return {
    success: true,
    message: "Admin user fetched",
    data: {
      id: u.id,
      panchayat_id: u.panchayat_id,
      name: u.name,
      email: `${u.role === 'admin' ? 'superadmin' : 'gpadmin'}_${u.id}@grampanchayat.gov.in`,
      role: (u.role === 'admin' ? 'super_admin' : 'gp_admin') as 'super_admin' | 'gp_admin',
      is_active: u.status === 'active' || u.status === undefined,
      panchayatName: u.panchayat_name || "Nerle Gram Panchayat",
      created_at: new Date().toISOString()
    },
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const create = async (
  userData: Omit<AdminUser, 'id' | 'created_at' | 'panchayatName'>
): Promise<ApiResponse<AdminUser>> => {
  const nextId = SEEDED_CITIZENS.length ? Math.max(...SEEDED_CITIZENS.map(c => c.id)) + 1 : 1;
  const newCitizen = {
    id: nextId,
    panchayat_id: userData.panchayat_id || 1,
    name: userData.name,
    mobile: '9823500' + nextId,
    gender: 'male',
    age: 40,
    address: 'Ward 1, Gram Panchayat',
    role: userData.role === 'super_admin' ? 'admin' : 'officer',
    status: 'active',
    panchayat_name: userData.panchayat_id === 2 ? 'Kole Gram Panchayat' : 'Nerle Gram Panchayat'
  };
  SEEDED_CITIZENS.push(newCitizen);

  return {
    success: true,
    message: "Admin user created successfully",
    data: {
      id: newCitizen.id,
      panchayat_id: newCitizen.panchayat_id,
      name: newCitizen.name,
      email: userData.email,
      role: userData.role as 'super_admin' | 'gp_admin',
      is_active: true,
      panchayatName: newCitizen.panchayat_name,
      created_at: new Date().toISOString()
    },
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const update = async (
  id: number,
  userData: Partial<Omit<AdminUser, 'id' | 'created_at'>>
): Promise<ApiResponse<AdminUser>> => {
  const citizen = SEEDED_CITIZENS.find(c => c.id === id);
  if (!citizen) throw new Error("Admin user not found");

  if (userData.name) citizen.name = userData.name;
  if (userData.role) citizen.role = userData.role === 'super_admin' ? 'admin' : 'officer';
  
  return {
    success: true,
    message: "Admin user updated successfully",
    data: {
      id: citizen.id,
      panchayat_id: citizen.panchayat_id,
      name: citizen.name,
      email: userData.email || '',
      role: (citizen.role === 'admin' ? 'super_admin' : 'gp_admin') as 'super_admin' | 'gp_admin',
      is_active: citizen.status === 'active' || citizen.status === undefined,
      panchayatName: citizen.panchayat_name || "Nerle Gram Panchayat",
      created_at: new Date().toISOString()
    },
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const toggleActive = async (id: number): Promise<ApiResponse<AdminUser>> => {
  const citizen = SEEDED_CITIZENS.find(c => c.id === id);
  if (!citizen) throw new Error("Admin user not found");

  citizen.status = citizen.status === 'active' ? 'inactive' : 'active';

  return {
    success: true,
    message: "Admin user status toggled successfully",
    data: {
      id: citizen.id,
      panchayat_id: citizen.panchayat_id,
      name: citizen.name,
      email: '',
      role: (citizen.role === 'admin' ? 'super_admin' : 'gp_admin') as 'super_admin' | 'gp_admin',
      is_active: citizen.status === 'active',
      panchayatName: citizen.panchayat_name || "Nerle Gram Panchayat",
      created_at: new Date().toISOString()
    },
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};
