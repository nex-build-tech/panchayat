import apiClient from '../client';
import { ENDPOINTS } from '../config';
import type { User } from '@store/authStore';

export interface SendOtpRequest  { mobile: string }
export interface SendOtpResponse { message: string; expiresIn: number }

export interface VerifyOtpRequest {
  mobile: string;
  otp: string;
}
export interface VerifyOtpResponse {
  token: string;
  refreshToken: string;
  user: User;
  isNewUser: boolean;
}

export interface UpdateProfileRequest {
  name: string;
  village: string;
  taluka: string;
  district: string;
  ward?: string;
}

const authApi = {
  sendOtp: (data: SendOtpRequest) =>
    apiClient.post<SendOtpResponse>(ENDPOINTS.AUTH.SEND_OTP, data),

  verifyOtp: (data: VerifyOtpRequest) =>
    apiClient.post<VerifyOtpResponse>(ENDPOINTS.AUTH.VERIFY_OTP, data),

  refreshToken: (refreshToken: string) =>
    apiClient.post<{ token: string; refreshToken: string }>(
      ENDPOINTS.AUTH.REFRESH, { refreshToken }
    ),

  logout: () =>
    apiClient.post(ENDPOINTS.AUTH.LOGOUT),

  getProfile: () =>
    apiClient.get<User>(ENDPOINTS.AUTH.PROFILE),

  updateProfile: (data: UpdateProfileRequest) =>
    apiClient.put<User>(ENDPOINTS.AUTH.PROFILE, data),
};

export default authApi;
