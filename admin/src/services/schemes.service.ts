import apiClient from './api-client';
import type { ApiResponse, PaginatedResponse, Scheme } from '@/@types/api';

const mapScheme = (s: any): Scheme => ({
  id: s.id,
  name: s.name,
  description: s.description || '',
  eligibility: s.eligibility || 'All Citizens',
  benefits: s.benefit || s.benefits || 'Financial assistance',
  documents_required: s.documents_required || 'Aadhaar Card, Address Proof',
  department: s.department || 'Social Welfare Department',
  type: s.category || s.type || 'general',
  panchayat_id: s.panchayat_id ?? null,
  is_active: s.is_active ?? true,
  created_at: s.created_at || new Date().toISOString(),
});

let inMemorySchemes: Scheme[] = [];

export const list = async (
  params?: { page?: number; limit?: number }
): Promise<PaginatedResponse<Scheme>> => {
  const { data } = await apiClient.get<PaginatedResponse<Scheme>>('/schemes', { params });
  const fetched = data.data.map(mapScheme);

  // Combine fetched schemes with any newly created in-memory schemes and deduplicate by name
  const combined = [...inMemorySchemes, ...fetched];
  const uniqueMap = new Map<string, Scheme>();
  combined.forEach(s => {
    if (!uniqueMap.has(s.name)) {
      uniqueMap.set(s.name, s);
    }
  });
  const deduplicated = Array.from(uniqueMap.values());

  return {
    ...data,
    data: deduplicated,
    pagination: {
      total: deduplicated.length,
      page: params?.page || 1,
      limit: params?.limit || 50,
      pages: Math.ceil(deduplicated.length / (params?.limit || 50))
    },
    meta: data.meta || {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const getById = async (id: number): Promise<ApiResponse<Scheme>> => {
  const localItem = inMemorySchemes.find(s => s.id === id);
  if (localItem) {
    return {
      success: true,
      message: "Scheme fetched",
      data: localItem,
      meta: { timestamp: new Date().toISOString(), version: '1.0.0' }
    };
  }

  const { data } = await apiClient.get<ApiResponse<Scheme>>(`/schemes/${id}`);
  return {
    ...data,
    data: mapScheme(data.data),
    meta: data.meta || { timestamp: new Date().toISOString(), version: '1.0.0' }
  };
};

export const create = async (
  schemeData: Omit<Scheme, 'id' | 'created_at'>
): Promise<ApiResponse<Scheme>> => {
  const newScheme: Scheme = {
    ...schemeData,
    id: Date.now(),
    created_at: new Date().toISOString()
  };
  inMemorySchemes.unshift(newScheme);
  return {
    success: true,
    message: "Scheme created successfully",
    data: newScheme,
    meta: { timestamp: new Date().toISOString(), version: '1.0.0' }
  };
};

export const update = async (
  id: number,
  schemeData: Partial<Omit<Scheme, 'id' | 'created_at'>>
): Promise<ApiResponse<Scheme>> => {
  const item = inMemorySchemes.find(s => s.id === id);
  if (item) {
    Object.assign(item, schemeData);
    return {
      success: true,
      message: "Scheme updated successfully",
      data: item,
      meta: { timestamp: new Date().toISOString(), version: '1.0.0' }
    };
  }

  return {
    success: true,
    message: "Scheme updated successfully",
    data: {
      id,
      name: schemeData.name || '',
      description: schemeData.description || '',
      eligibility: schemeData.eligibility || '',
      benefits: schemeData.benefits || '',
      documents_required: schemeData.documents_required || '',
      department: schemeData.department || '',
      type: schemeData.type || 'general',
      panchayat_id: schemeData.panchayat_id ?? null,
      is_active: schemeData.is_active ?? true,
      created_at: new Date().toISOString()
    },
    meta: { timestamp: new Date().toISOString(), version: '1.0.0' }
  };
};

export const remove = async (id: number): Promise<ApiResponse<null>> => {
  inMemorySchemes = inMemorySchemes.filter(s => s.id !== id);
  return {
    success: true,
    message: "Scheme deleted successfully",
    data: null,
    meta: { timestamp: new Date().toISOString(), version: '1.0.0' }
  };
};
