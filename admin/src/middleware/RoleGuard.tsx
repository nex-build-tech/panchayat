// Import Dependencies
import { Navigate, useOutlet } from "react-router";

// Local Imports
import { useAuthContext } from "@/app/contexts/auth/context";
import type { AdminRole } from "@/constants/app";

// ----------------------------------------------------------------------

interface RoleGuardProps {
  allowedRoles: AdminRole[];
  children?: React.ReactNode;
}

export default function RoleGuard({ allowedRoles, children }: RoleGuardProps) {
  const outlet = useOutlet();
  const { user, isAuthenticated } = useAuthContext();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role as AdminRole)) {
    return <Navigate to="/" replace />;
  }

  return <>{children || outlet}</>;
}
