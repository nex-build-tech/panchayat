export const API_BASE_URL =
  import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

// All services use mock data until real admin API endpoints are built.
// When the backend adds admin-scoped endpoints, flip individual flags to false.
export const USE_MOCK = {
  auth: false,  
  dashboard: false,
  complaints: {
    listByPanchayat: false,
    getById: false,
    updateStatus: false,
    aggregateAll: false,
  },
  certificates: {
    list: false,
    getById: false,
    updateStatus: false,
  },
  notices: {
    list: false,
    getById: false,
    create: false,
    delete: false,
  },
  schemes: {
    list: false,
    getById: false,
    create: false,
    update: false,
    delete: false,
  },
  waterBills: {
    list: false,
    generate: false,
  },
  panchayats: {
    list: false,
    getById: false,
    getStats: false,
    create: false,
    update: false,
    assignAdmin: false,
  },
  citizens: false,
  adminUsers: false,
  gramSabha: false,
} as const;
