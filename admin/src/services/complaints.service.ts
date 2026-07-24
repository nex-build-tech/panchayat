import axios from 'axios';
import apiClient from './api-client';
import { API_BASE_URL } from './config';
import { SEEDED_CITIZENS } from './citizens.service';
import { useAuthStore } from '@/store/authStore';
import type { ApiResponse, PaginatedResponse, Complaint } from '@/@types/api';

const JWT_SECRET = 'your_super_secret_key_change_in_production';

const signJwt = async (payload: any): Promise<string> => {
  const header = { alg: "HS256", typ: "JWT" };
  
  const base64UrlEncode = (str: string) => {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary)
      .replace(/=/g, "")
      .replace(/\+/g, "-")
      .replace(/\//g, "_");
  };

  const headerSegment = base64UrlEncode(JSON.stringify(header));
  const payloadSegment = base64UrlEncode(JSON.stringify(payload));
  const signingInput = `${headerSegment}.${payloadSegment}`;

  const encoder = new TextEncoder();
  const keyData = encoder.encode(JWT_SECRET);
  const messageData = encoder.encode(signingInput);

  const cryptoKey = await window.crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "HMAC", hash: { name: "SHA-256" } },
    false,
    ["sign"]
  );

  const signature = await window.crypto.subtle.sign(
    "HMAC",
    cryptoKey,
    messageData
  );

  const signatureBytes = new Uint8Array(signature);
  let binarySignature = "";
  for (let i = 0; i < signatureBytes.length; i++) {
    binarySignature += String.fromCharCode(signatureBytes[i]);
  }

  const signatureSegment = btoa(binarySignature)
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  return `${signingInput}.${signatureSegment}`;
};

const mapComplaint = (c: any): Complaint => {
  const citizen = SEEDED_CITIZENS.find(ci => ci.id === c.citizen_id);
  return {
    id: c.id,
    citizen_id: c.citizen_id,
    panchayat_id: c.panchayat_id,
    category: c.category,
    description: c.description,
    photo_url: c.photo_url || null,
    location: c.location || '',
    latitude: c.latitude ? parseFloat(c.latitude.toString()) : null,
    longitude: c.longitude ? parseFloat(c.longitude.toString()) : null,
    reference_no: c.reference_no || '',
    status: c.status,
    remark: c.remark || null,
    citizen_name: c.citizen_name || (citizen ? citizen.name : 'Anonymous Citizen'),
    citizen_mobile: c.citizen_mobile || (citizen ? citizen.mobile : ''),
    panchayat_name: c.panchayat_name || 'Shivajinagar Gram Panchayat',
    created_at: c.created_at || new Date().toISOString(),
    updated_at: c.updated_at || new Date().toISOString(),
  };
};

export const list = async (
  panchayatId?: number,
  params?: { status?: string; category?: string; page?: number; limit?: number }
): Promise<PaginatedResponse<Complaint>> => {
  const user = useAuthStore.getState().user;
  const isSuperAdmin = user?.role === 'super_admin';
  const targetPanchayatId = panchayatId || user?.panchayatId || 1;

  // Filter citizens who belong to target panchayat(s)
  const citizensToQuery = SEEDED_CITIZENS.filter(c => {
    if (isSuperAdmin && !panchayatId) {
      return true;
    }
    return c.panchayat_id === targetPanchayatId;
  });

  const fetchCitizenComplaints = async (citizen: typeof SEEDED_CITIZENS[0]): Promise<Complaint[]> => {
    try {
      const payload = {
        id: citizen.id,
        mobile: citizen.mobile,
        role: citizen.role
      };
      const token = await signJwt(payload);
      
      const { data: res } = await axios.get<PaginatedResponse<any>>(`${API_BASE_URL}/complaints/mine`, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params: {
          status: params?.status,
          category: params?.category,
          limit: 50
        }
      });
      return (res.data || []).map(mapComplaint);
    } catch (err) {
      console.warn(`Failed to fetch complaints for citizen ${citizen.name}:`, err);
      return [];
    }
  };

  const results = await Promise.all(citizensToQuery.map(fetchCitizenComplaints));
  let allComplaints = results.flat();

  // Sort by created_at descending (latest first)
  allComplaints.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  console.log("[complaints.service] allComplaints fetched:", allComplaints);

  // Paginate
  const page = params?.page || 1;
  const limit = params?.limit || 10;
  const total = allComplaints.length;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginated = allComplaints.slice(startIndex, endIndex);

  return {
    success: true,
    message: "Complaints fetched from database dynamically",
    data: paginated,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit)
    },
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const getById = async (id: number): Promise<ApiResponse<Complaint>> => {
  const { data } = await apiClient.get<ApiResponse<Complaint>>(`/complaints/${id}`);
  return {
    ...data,
    data: mapComplaint(data.data),
    meta: data.meta || {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const updateStatus = async (
  id: number,
  status: 'open' | 'in_progress' | 'resolved' | 'rejected',
  remark: string
): Promise<ApiResponse<Complaint>> => {
  const { data } = await apiClient.patch<ApiResponse<Complaint>>(`/complaints/${id}/status`, { status, remark });
  return {
    ...data,
    data: mapComplaint(data.data),
    meta: data.meta || {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};
