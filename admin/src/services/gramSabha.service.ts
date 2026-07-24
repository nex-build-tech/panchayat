import apiClient from './api-client';
import type { ApiResponse, PaginatedResponse, GramSabhaMeeting } from '@/@types/api';

const mapMeeting = (m: any): GramSabhaMeeting => ({
  id: m.id,
  panchayat_id: m.panchayat_id,
  title: m.title,
  date: m.date ? new Date(m.date).toISOString().split('T')[0] : '',
  time: m.time || '',
  venue: m.venue || '',
  agenda: Array.isArray(m.agenda) ? m.agenda.join('\n') : (m.agenda || ''),
  status: m.status || 'scheduled',
  attendees_count: m.attendees || 0,
  panchayat_name: m.panchayat_id === 1 ? 'Shivajinagar Gram Panchayat' : 'Koregaon Gram Panchayat',
  created_at: m.created_at || new Date().toISOString()
});

export const list = async (
  params?: { panchayatId?: number; status?: string; page?: number; limit?: number }
): Promise<PaginatedResponse<GramSabhaMeeting>> => {
  const pId = params?.panchayatId || 1;
  const { data } = await apiClient.get<ApiResponse<any[]>>('/gram-sabha/meetings', {
    params: {
      panchayat_id: pId,
      status: params?.status,
      page: params?.page,
      limit: params?.limit
    }
  });

  return {
    success: data.success,
    message: data.message,
    data: data.data.map(mapMeeting),
    pagination: {
      total: data.data.length,
      page: params?.page || 1,
      limit: params?.limit || 10,
      pages: 1
    },
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const getById = async (id: number): Promise<ApiResponse<GramSabhaMeeting>> => {
  const { data } = await apiClient.get<ApiResponse<any>>(`/gram-sabha/meetings/${id}`);
  return {
    ...data,
    data: mapMeeting(data.data),
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const create = async (
  meetingData: Omit<GramSabhaMeeting, 'id' | 'panchayat_name' | 'status' | 'attendees_count' | 'created_at'>
): Promise<ApiResponse<GramSabhaMeeting>> => {
  const { data } = await apiClient.post<ApiResponse<any>>('/gram-sabha/meetings', {
    title: meetingData.title,
    date: meetingData.date,
    time: meetingData.time,
    venue: meetingData.venue,
    agenda: meetingData.agenda,
    panchayat_id: meetingData.panchayat_id
  });
  return {
    ...data,
    data: mapMeeting(data.data),
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};
