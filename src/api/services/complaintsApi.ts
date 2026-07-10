import apiClient from '../client';
import { ENDPOINTS } from '../config';

export type ComplaintStatus = 'pending' | 'assigned' | 'in_progress' | 'resolved' | 'closed';

export type ComplaintCategory =
  | 'water_leakage'
  | 'garbage'
  | 'road_damage'
  | 'street_light'
  | 'drainage'
  | 'electricity'
  | 'other';

export interface ComplaintTimeline {
  id: string;
  status: ComplaintStatus;
  message: string;
  updatedBy: string;
  timestamp: string;
}

export interface Complaint {
  id: string;
  complaintNumber: string;
  category: ComplaintCategory;
  description: string;
  location?: { lat: number; lng: number; address: string };
  photos: string[];
  status: ComplaintStatus;
  assignedTo?: string;
  timeline: ComplaintTimeline[];
  citizenId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateComplaintRequest {
  category: ComplaintCategory;
  description: string;
  location?: { lat: number; lng: number; address: string };
  photos?: string[];
}

const complaintsApi = {
  getMyComplaints: (page = 1, limit = 20) =>
    apiClient.get<{ data: Complaint[]; total: number; page: number }>(
      ENDPOINTS.COMPLAINTS.MY_LIST,
      { params: { page, limit } }
    ),

  getComplaint: (id: string) =>
    apiClient.get<Complaint>(ENDPOINTS.COMPLAINTS.DETAIL.replace(':id', id)),

  createComplaint: (data: CreateComplaintRequest) =>
    apiClient.post<Complaint>(ENDPOINTS.COMPLAINTS.CREATE, data),

  uploadPhoto: (formData: FormData) =>
    apiClient.post<{ url: string }>(
      ENDPOINTS.COMPLAINTS.UPLOAD_PHOTO,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    ),

  getAllComplaints: (params?: { status?: ComplaintStatus; page?: number }) =>
    apiClient.get<{ data: Complaint[]; total: number }>(
      ENDPOINTS.COMPLAINTS.LIST,
      { params }
    ),
};

export { complaintsApi };
export default complaintsApi;
