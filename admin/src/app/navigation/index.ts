import { NavigationTree } from "@/@types/navigation";

export const navigation: NavigationTree[] = [
  {
    id: "dashboard",
    type: "item",
    path: "/dashboard",
    title: "Dashboard",
    icon: "dashboards.crm-analytics",
  },
  {
    id: "panchayats",
    type: "item",
    path: "/panchayats",
    title: "Panchayats",
    icon: "dashboards.workspaces",
    allowedRoles: ["super_admin"],
  },
  {
    id: "citizens",
    type: "item",
    path: "/citizens",
    title: "Citizens",
    icon: "dashboards.employees",
  },
  {
    id: "complaints",
    type: "item",
    path: "/complaints",
    title: "Complaints",
    icon: "apps.todo",
  },
  {
    id: "certificates",
    type: "item",
    path: "/certificates",
    title: "Certificates",
    icon: "forms.ekyc-form",
  },
  {
    id: "notices",
    type: "item",
    path: "/notices",
    title: "Notices & Announcements",
    icon: "dashboards.influencer",
  },
  {
    id: "schemes",
    type: "item",
    path: "/schemes",
    title: "Government Schemes",
    icon: "dashboards.personal",
  },
  {
    id: "water-bills",
    type: "item",
    path: "/water-bills",
    title: "Water Bills",
    icon: "prototypes.invoice",
  },
  {
    id: "gram-sabha",
    type: "item",
    path: "/gram-sabha",
    title: "Gram Sabha Meetings",
    icon: "dashboards.meetings",
  },
  {
    id: "admin-users",
    type: "item",
    path: "/admin-users",
    title: "Admin Users",
    icon: "settings.general",
    allowedRoles: ["super_admin"],
  },
];
export type { NavigationTree };
