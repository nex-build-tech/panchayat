import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { complaintsApi, type CreateComplaintRequest } from '@api/services/complaintsApi';
import { QUERY_KEYS } from '@constants/index';
import { extractApiError } from '@api/client';

export const useMyComplaints = (page = 1) => {
  return useQuery({
    queryKey: [...QUERY_KEYS.myComplaints, page],
    queryFn: () => complaintsApi.getMyComplaints(page),
    select: (res) => res.data,
  });
};

export const useComplaint = (id: string) => {
  return useQuery({
    queryKey: ['complaint', id],
    queryFn: () => complaintsApi.getComplaint(id),
    select: (res) => res.data,
    enabled: !!id,
  });
};

export const useCreateComplaint = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateComplaintRequest) => complaintsApi.createComplaint(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.myComplaints });
    },
    onError: (err) => {
      const { message } = extractApiError(err);
      console.error('Create complaint error:', message);
    },
  });
};
