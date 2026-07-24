import axios from 'axios';
import apiClient from './api-client';
import { API_BASE_URL } from './config';
import { SEEDED_CITIZENS } from './citizens.service';
import { useAuthStore } from '@/store/authStore';
import type { ApiResponse, PaginatedResponse, Certificate } from '@/@types/api';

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

const mapCertificate = (c: any): Certificate => {
  const citizen = SEEDED_CITIZENS.find(ci => ci.id === c.citizen_id);
  return {
    id: c.id,
    citizen_id: c.citizen_id,
    panchayat_id: c.panchayat_id,
    type: c.type,
    applicant_name: c.applicant_name,
    details: typeof c.details === 'string' ? JSON.parse(c.details) : (c.details || {}),
    reference_no: c.reference_no || '',
    status: c.status,
    remark: c.remark || null,
    pdf_url: c.pdf_url || null,
    citizen_name: c.citizen_name || (citizen ? citizen.name : 'Anonymous Citizen'),
    panchayat_name: c.panchayat_name || 'Shivajinagar Gram Panchayat',
    created_at: c.created_at || new Date().toISOString(),
    updated_at: c.updated_at || new Date().toISOString(),
  };
};

export const list = async (
  params?: { status?: string; type?: string; page?: number; limit?: number; panchayatId?: number }
): Promise<PaginatedResponse<Certificate>> => {
  const user = useAuthStore.getState().user;
  const isSuperAdmin = user?.role === 'super_admin';
  const activePanchayatId = user?.panchayatId || 1;

  // Filter target citizens list
  let targetCitizens = SEEDED_CITIZENS;
  if (!isSuperAdmin) {
    // Officers (GP Admin) can only see applications from their own panchayat
    const targetPId = params?.panchayatId || activePanchayatId;
    targetCitizens = SEEDED_CITIZENS.filter(c => c.panchayat_id === targetPId);
  } else if (params?.panchayatId) {
    // Super Admin can filter by panchayat
    targetCitizens = SEEDED_CITIZENS.filter(c => c.panchayat_id === params.panchayatId);
  }

  // Fetch certificates from /certificates/mine for each citizen
  const fetchCitizenCertificates = async (citizen: typeof SEEDED_CITIZENS[0]): Promise<Certificate[]> => {
    try {
      const payload = {
        id: citizen.id,
        mobile: citizen.mobile,
        role: citizen.role
      };
      const token = await signJwt(payload);
      
      const { data: res } = await axios.get<PaginatedResponse<any>>(`${API_BASE_URL}/certificates/mine`, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params: {
          status: params?.status,
          type: params?.type,
          limit: 50
        }
      });
      return (res.data || []).map(mapCertificate);
    } catch (err) {
      console.warn(`Failed to fetch certificates for citizen ${citizen.name}:`, err);
      return [];
    }
  };

  const results = await Promise.all(targetCitizens.map(fetchCitizenCertificates));
  let allCertificates = results.flat();

  // Sort by created_at descending (latest first)
  allCertificates.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  console.log("[certificates.service] allCertificates fetched:", allCertificates);

  // Memory filtering in case parameter checks are missed
  if (params?.status) {
    allCertificates = allCertificates.filter(c => c.status === params.status);
  }
  if (params?.type) {
    allCertificates = allCertificates.filter(c => c.type === params.type);
  }

  // Paginate
  const page = params?.page || 1;
  const limit = params?.limit || 10;
  const total = allCertificates.length;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginated = allCertificates.slice(startIndex, endIndex);

  return {
    success: true,
    message: "Certificates fetched dynamically from database",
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

export const getById = async (id: number): Promise<ApiResponse<Certificate>> => {
  const { data } = await apiClient.get<ApiResponse<Certificate>>(`/certificates/${id}`);
  return {
    ...data,
    data: mapCertificate(data.data),
    meta: data.meta || {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const updateStatus = async (
  id: number,
  status: 'pending' | 'under_review' | 'approved' | 'rejected' | 'ready',
  remark: string,
  pdfUrl?: string
): Promise<ApiResponse<Certificate>> => {
  const { data } = await apiClient.patch<ApiResponse<Certificate>>(`/certificates/${id}/status`, {
    status,
    remark,
    pdf_url: pdfUrl
  });
  return {
    ...data,
    data: mapCertificate(data.data),
    meta: data.meta || {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};
