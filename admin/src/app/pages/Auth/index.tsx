// Import Dependencies
import { useState } from "react";
import { PhoneIcon, KeyIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";

// Local Imports
import { Button, Card, Input, InputErrorMsg } from "@/components/ui";
import { useAuthContext } from "@/app/contexts/auth/context";
import { Page } from "@/components/shared/Page";

export default function SignIn() {
  const { sendOtp, verifyOtp, errorMessage, isLoading } = useAuthContext();
  const [step, setStep] = useState<"mobile" | "otp">("mobile");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    // Validate mobile number: must be 10 digits
    const cleanMobile = mobile.replace(/\D/g, "");
    if (cleanMobile.length !== 10) {
      setLocalError("Please enter a valid 10-digit mobile number");
      return;
    }

    try {
      await sendOtp(cleanMobile);
      setStep("otp");
    } catch {
      // Error is set in AuthContext and displayed via errorMessage
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    if (otp.length !== 6) {
      setLocalError("Please enter a valid 6-digit OTP code");
      return;
    }

    try {
      const cleanMobile = mobile.replace(/\D/g, "");
      await verifyOtp(cleanMobile, otp);
    } catch {
      // Error is handled in AuthProvider
    }
  };

  const handleQuickLogin = async (role: "super" | "gp") => {
    setLocalError(null);
    // Vijay Suresh Kadam (admin -> super_admin) is 9876543211
    // Sunita Vijay More (officer -> gp_admin) is 9876543210
    const testMobile = role === "super" ? "9876543211" : "9876543210";
    const testOtp = "123456";
    const desiredRole = role === "super" ? "super_admin" : "gp_admin";

    try {
      await sendOtp(testMobile);
      await verifyOtp(testMobile, testOtp, desiredRole);
    } catch {
      // Error is set in AuthContext
    }
  };

  const handleBackToMobile = () => {
    setStep("mobile");
    setOtp("");
    setLocalError(null);
  };

  return (
    <Page title="Admin Login">
      <main className="min-h-screen grid w-full grow grid-cols-1 place-items-center bg-gray-50 dark:bg-dark-950">
        <div className="w-full max-w-[26rem] p-4 sm:px-5">
          <div className="text-center">
            <div className="flex justify-center mb-2">
              <span className="text-4xl">🏛️</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-100 tracking-tight">
                Smart Gram Panchayat
              </h2>
              <p className="text-sm text-gray-500 dark:text-dark-300 mt-1">
                Admin CRM & Management Portal
              </p>
            </div>
          </div>
          <Card className="mt-5 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-dark-700">
            {step === "mobile" ? (
              <form onSubmit={handleSendOtp} autoComplete="off">
                <div className="space-y-4">
                  <Input
                    label="Mobile Number"
                    placeholder="Enter 10-digit mobile number"
                    type="tel"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    prefix={
                      <PhoneIcon
                        className="size-5 transition-colors duration-200"
                        strokeWidth="1"
                      />
                    }
                  />
                </div>

                <div className="mt-2">
                  <InputErrorMsg when={!!localError || !!errorMessage}>
                    {localError || errorMessage}
                  </InputErrorMsg>
                </div>

                <Button
                  type="submit"
                  className="mt-5 w-full"
                  color="primary"
                  disabled={isLoading}
                >
                  {isLoading ? "Sending OTP..." : "Send Verification OTP"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} autoComplete="off">
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500 dark:text-dark-300">
                      OTP sent to: <strong>{mobile}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={handleBackToMobile}
                      className="inline-flex items-center text-xs text-primary-500 hover:text-primary-600 font-medium gap-1"
                    >
                      <ArrowLeftIcon className="size-3" /> Change
                    </button>
                  </div>
                  <Input
                    label="Enter 6-Digit OTP"
                    placeholder="Enter 6-digit OTP code"
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    prefix={
                      <KeyIcon
                        className="size-5 transition-colors duration-200"
                        strokeWidth="1"
                      />
                    }
                  />
                </div>

                <div className="mt-2">
                  <InputErrorMsg when={!!localError || !!errorMessage}>
                    {localError || errorMessage}
                  </InputErrorMsg>
                </div>

                <Button
                  type="submit"
                  className="mt-5 w-full"
                  color="primary"
                  disabled={isLoading}
                >
                  {isLoading ? "Verifying..." : "Verify OTP & Sign In"}
                </Button>
              </form>
            )}

            <div className="my-5 flex items-center space-x-3 text-xs rtl:space-x-reverse">
              <div className="h-px flex-1 bg-gray-200 dark:bg-dark-700"></div>
              <p className="text-gray-400">DEV QUICK LOGIN</p>
              <div className="h-px flex-1 bg-gray-200 dark:bg-dark-700"></div>
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                onClick={() => handleQuickLogin("super")}
                className="h-10 flex-1 text-xs"
                variant="outlined"
                disabled={isLoading}
              >
                Super Admin
              </Button>
              <Button
                type="button"
                onClick={() => handleQuickLogin("gp")}
                className="h-10 flex-1 text-xs"
                variant="outlined"
                disabled={isLoading}
              >
                GP Admin
              </Button>
            </div>
          </Card>
          <div className="mt-8 text-center text-xs text-gray-400 dark:text-dark-400">
            <p>© 2026 Smart Gram Panchayat. All rights reserved.</p>
          </div>
        </div>
      </main>
    </Page>
  );
}
