import { User } from "@/@types/user";
import { createSafeContext } from "@/utils/createSafeContext";

export interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;
  errorMessage: string | null;
  user: User | null;
  sendOtp: (mobile: string) => Promise<void>;
  verifyOtp: (mobile: string, otp: string, role?: 'super_admin' | 'gp_admin') => Promise<void>;
  logout: () => Promise<void>;
}

export const [AuthProvider, useAuthContext] =
  createSafeContext<AuthContextType>(
    "useAuthContext must be used within AuthProvider",
  );
