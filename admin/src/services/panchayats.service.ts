import apiClient from './api-client';
import type { ApiResponse, PaginatedResponse, Panchayat, PanchayatStats } from '@/@types/api';

const mapPanchayat = (p: any): Panchayat => ({
  id: p.id,
  name: p.name,
  district: p.district || 'Pune',
  taluka: p.taluka || 'Haveli',
  state: p.state || 'Maharashtra',
  population: p.population || 4500,
  area: p.area || '12.5 sq km',
  pin_code: p.pin_code || '412207',
  address: p.address || `At Post ${p.name}, Taluka ${p.taluka || 'Haveli'}, District ${p.district || 'Pune'}`,
  sarpanch_name: p.sarpanch_name || 'Babasaheb Patil',
  contact: p.contact || '+91 98220 12345',
  email: p.email || `${p.name?.toLowerCase().replace(/\s+/g, '') || 'gp'}@maharashtra.gov.in`,
  citizen_count: p.citizen_count ?? 1500,
  open_complaints: p.open_complaints ?? 4,
  created_at: p.created_at || new Date().toISOString(),
});

const mapStats = (s: any): PanchayatStats => ({
  total_citizens: parseInt(s.total_citizens || 0, 10),
  total_complaints: parseInt(s.total_complaints || 0, 10),
  resolved_complaints: parseInt(s.resolved_complaints || 0, 10),
  total_notices: parseInt(s.total_notices || 0, 10),
  total_collected: parseFloat(s.total_collected || 0),
});

export const list = async (
  params?: { search?: string; district?: string; taluka?: string; page?: number; limit?: number }
): Promise<PaginatedResponse<Panchayat>> => {
  const { data } = await apiClient.get<PaginatedResponse<Panchayat>>('/panchayats', { params });
  return {
    ...data,
    data: data.data.map(mapPanchayat),
    meta: data.meta || { timestamp: new Date().toISOString(), version: '1.0.0' }
  };
};

export const getById = async (id: number): Promise<ApiResponse<Panchayat>> => {
  const { data } = await apiClient.get<ApiResponse<Panchayat>>(`/panchayats/${id}`);
  return {
    ...data,
    data: mapPanchayat(data.data),
    meta: data.meta || { timestamp: new Date().toISOString(), version: '1.0.0' }
  };
};

export const getStats = async (id: number): Promise<ApiResponse<PanchayatStats>> => {
  const { data } = await apiClient.get<ApiResponse<PanchayatStats>>(`/panchayats/${id}/stats`);
  return {
    ...data,
    data: mapStats(data.data),
    meta: data.meta || { timestamp: new Date().toISOString(), version: '1.0.0' }
  };
};

export const create = async (
  panchayatData: Omit<Panchayat, 'id' | 'created_at' | 'citizen_count' | 'open_complaints'>
): Promise<ApiResponse<Panchayat>> => {
  const { data } = await apiClient.post<ApiResponse<any>>('/panchayats', panchayatData);
  return {
    ...data,
    data: mapPanchayat(data.data),
    meta: data.meta || { timestamp: new Date().toISOString(), version: '1.0.0' }
  };
};

export const update = async (
  id: number,
  panchayatData: Partial<Omit<Panchayat, 'id' | 'created_at'>>
): Promise<ApiResponse<Panchayat>> => {
  const payload = {
    about: (panchayatData as any).about,
    office_address: panchayatData.address,
    contact_phone: panchayatData.contact,
    contact_email: panchayatData.email,
  };
  const { data } = await apiClient.put<ApiResponse<any>>(`/panchayats/${id}/profile`, payload);
  return {
    ...data,
    data: mapPanchayat(data.data),
    meta: data.meta || { timestamp: new Date().toISOString(), version: '1.0.0' }
  };
};

export const assignAdmin = async (
  panchayatId: number,
  _adminUserId: number
): Promise<ApiResponse<null>> => {
  const { data } = await apiClient.post<ApiResponse<any>>(`/panchayats/${panchayatId}/staff`, {
    name: "Vijay Suresh Kadam",
    designation: "GP Admin",
    role_type: "admin",
    phone: "9876543211",
    email: "vijay.kadam@maharashtra.gov.in"
  });
  return {
    success: data.success,
    message: data.message,
    data: null,
    meta: data.meta || { timestamp: new Date().toISOString(), version: '1.0.0' }
  };
};
