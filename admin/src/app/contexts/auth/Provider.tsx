// Import Dependencies
import { ReactNode, useState } from "react";

// Local Imports
import { AuthProvider as AuthContext } from "./context";
import { useAuthStore } from "@/store/authStore";
import { sendOtp as authServiceSendOtp, verifyOtp as authServiceVerifyOtp } from "@/services/auth.service";

// ----------------------------------------------------------------------

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user, isAuthenticated, logout, setAuth } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const sendOtp = async (mobile: string) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await authServiceSendOtp(mobile);
      if (!response.success) {
        throw new Error(response.message || "Failed to send OTP");
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to send OTP. Please try again.";
      setErrorMessage(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOtp = async (mobile: string, otp: string, role?: 'super_admin' | 'gp_admin') => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await authServiceVerifyOtp(mobile, otp, role);
      if (response.success && response.data) {
        const authToken = response.data.accessToken ?? response.data.token;
        const refreshToken = response.data.refreshToken ?? null;
        if (!authToken) {
          throw new Error("Authentication token was not returned by the server");
        }
        setAuth(response.data.user, authToken, refreshToken);
      } else {
        throw new Error(response.message || "OTP verification failed");
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Verification failed. Please check your OTP.";
      setErrorMessage(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  if (!children) {
    return null;
  }

  return (
    <AuthContext
      value={{
        isAuthenticated,
        isLoading,
        isInitialized: true,
        errorMessage,
        user,
        sendOtp,
        verifyOtp,
        logout: async () => {
          logout();
        },
      }}
    >
      {children}
    </AuthContext>
  );
}
