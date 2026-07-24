import { Navigate, RouteObject } from "react-router";

import AuthGuard from "@/middleware/AuthGuard";
import RoleGuard from "@/middleware/RoleGuard";
import { DynamicLayout } from "../layouts/DynamicLayout";

/**
 * Protected routes configuration
 * These routes require authentication to access
 * Uses AuthGuard middleware to verify user authentication
 */
const protectedRoutes: RouteObject = {
  id: "protected",
  Component: AuthGuard,
  children: [
    {
      Component: DynamicLayout,
      children: [
        {
          index: true,
          element: <Navigate to="/dashboard" replace />,
        },
        {
          path: "/dashboard",
          lazy: async () => ({
            Component: (await import("@/app/pages/dashboard")).default,
          }),
        },
        {
          path: "/complaints",
          children: [
            {
              index: true,
              lazy: async () => ({
                Component: (await import("@/app/pages/complaints")).default,
              }),
            },
            {
              path: ":id",
              lazy: async () => ({
                Component: (await import("@/app/pages/complaints/detail")).default,
              }),
            },
          ],
        },
        {
          path: "/certificates",
          children: [
            {
              index: true,
              lazy: async () => ({
                Component: (await import("@/app/pages/certificates")).default,
              }),
            },
            {
              path: ":id",
              lazy: async () => ({
                Component: (await import("@/app/pages/certificates/detail")).default,
              }),
            },
          ],
        },
        {
          path: "/notices",
          lazy: async () => ({
            Component: (await import("@/app/pages/notices")).default,
          }),
        },
        {
          path: "/schemes",
          lazy: async () => ({
            Component: (await import("@/app/pages/schemes")).default,
          }),
        },
        {
          path: "/water-bills",
          lazy: async () => ({
            Component: (await import("@/app/pages/water-bills")).default,
          }),
        },
        {
          path: "/gram-sabha",
          lazy: async () => ({
            Component: (await import("@/app/pages/gram-sabha")).default,
          }),
        },
        {
          path: "/citizens",
          lazy: async () => ({
            Component: (await import("@/app/pages/citizens")).default,
          }),
        },
        // ─── Super Admin Only Routes ───────────────────────────────
        {
          path: "/panchayats",
          element: <RoleGuard allowedRoles={["super_admin"]} />,
          children: [
            {
              index: true,
              lazy: async () => ({
                Component: (await import("@/app/pages/panchayats")).default,
              }),
            },
            {
              path: ":id",
              lazy: async () => ({
                Component: (await import("@/app/pages/panchayats/detail")).default,
              }),
            },
          ],
        },
        {
          path: "/admin-users",
          element: <RoleGuard allowedRoles={["super_admin"]} />,
          children: [
            {
              index: true,
              lazy: async () => ({
                Component: (await import("@/app/pages/admin-users")).default,
              }),
            },
          ],
        },
      ],
    },
  ],
};

export { protectedRoutes };
export default protectedRoutes;
