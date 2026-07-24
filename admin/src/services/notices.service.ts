import apiClient from './api-client';
import type { ApiResponse, PaginatedResponse, Notice } from '@/@types/api';

const mapNotice = (n: any): Notice => ({
  id: n.id,
  panchayat_id: n.panchayat_id,
  title: n.title,
  body: n.body,
  type: (n.type === 'emergency' || n.type === 'urgent')
    ? 'urgent'
    : (n.type === 'meeting' ? 'meeting' : (n.type === 'tender' ? 'tender' : 'general')),
  is_pinned: Boolean(n.is_pinned),
  created_by: n.created_by || 1,
  panchayat_name: n.panchayat_name || 'Shivajinagar Gram Panchayat',
  created_at: n.created_at || new Date().toISOString(),
});

export const list = async (
  params?: { panchayat_id?: number; type?: string; page?: number; limit?: number }
): Promise<PaginatedResponse<Notice>> => {
  const { data } = await apiClient.get<PaginatedResponse<Notice>>('/notices', { params });
  const mapped = data.data.map(mapNotice);
  const uniqueMap = new Map<string, Notice>();
  mapped.forEach(n => {
    const key = `${n.panchayat_id}_${n.title}`;
    if (!uniqueMap.has(key)) {
      uniqueMap.set(key, n);
    }
  });
  const deduplicated = Array.from(uniqueMap.values());

  return {
    ...data,
    data: deduplicated,
    meta: data.meta || {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const getById = async (id: number): Promise<ApiResponse<Notice>> => {
  const { data } = await apiClient.get<ApiResponse<Notice>>(`/notices/${id}`);
  return {
    ...data,
    data: mapNotice(data.data),
    meta: data.meta || {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const create = async (
  noticeData: Omit<Notice, 'id' | 'created_at' | 'panchayat_name'>
): Promise<ApiResponse<Notice>> => {
  // Map frontend types ('urgent' / 'tender') to backend ENUM ('emergency' / 'general')
  const mappedType =
    noticeData.type === 'urgent'
      ? 'emergency'
      : (noticeData.type === 'tender' ? 'general' : noticeData.type);

  const payload = {
    panchayat_id: noticeData.panchayat_id,
    title: noticeData.title,
    body: noticeData.body,
    type: mappedType,
  };

  const { data } = await apiClient.post<ApiResponse<Notice>>('/notices', payload);
  return {
    ...data,
    data: mapNotice(data.data),
    meta: data.meta || {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const remove = async (id: number): Promise<ApiResponse<null>> => {
  const { data } = await apiClient.delete<ApiResponse<null>>(`/notices/${id}`);
  return data;
};
