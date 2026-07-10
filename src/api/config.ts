export const API_CONFIG = {
  BASE_URL: process.env.EXPO_PUBLIC_API_URL ?? 'https://api.grampanchayat.gov.in/v1',
  TIMEOUT: 30_000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1_000,
} as const;

export const ENDPOINTS = {
  // Auth
  AUTH: {
    SEND_OTP:   '/auth/send-otp',
    VERIFY_OTP: '/auth/verify-otp',
    REFRESH:    '/auth/refresh',
    LOGOUT:     '/auth/logout',
    PROFILE:    '/auth/profile',
  },

  // Services / Certificates
  SERVICES: {
    LIST:         '/services',
    APPLY:        '/services/apply',
    STATUS:       '/services/:id/status',
    MY_APPS:      '/services/my-applications',
    DOWNLOAD:     '/services/:id/download',
    UPLOAD_DOC:   '/services/upload',
  },

  // Complaints
  COMPLAINTS: {
    LIST:         '/complaints',
    CREATE:       '/complaints',
    DETAIL:       '/complaints/:id',
    UPDATE:       '/complaints/:id',
    MY_LIST:      '/complaints/my',
    UPLOAD_PHOTO: '/complaints/upload-photo',
  },

  // Notices
  NOTICES: {
    LIST:   '/notices',
    DETAIL: '/notices/:id',
  },

  // Payments
  PAYMENTS: {
    DUES:           '/payments/dues',
    HISTORY:        '/payments/history',
    INITIATE:       '/payments/initiate',
    VERIFY:         '/payments/verify',
    RECEIPT:        '/payments/:id/receipt',
    QR:             '/payments/qr',
  },

  // Gram Sabha
  GRAM_SABHA: {
    MEETINGS: '/gram-sabha/meetings',
    DETAIL:   '/gram-sabha/meetings/:id',
    VOTE:     '/gram-sabha/vote',
    ATTENDANCE:'/gram-sabha/attendance',
  },

  // Schemes
  SCHEMES: {
    LIST:             '/schemes',
    DETAIL:           '/schemes/:id',
    CHECK_ELIGIBILITY:'/schemes/:id/eligibility',
    BOOKMARK:         '/schemes/:id/bookmark',
    BOOKMARKED:       '/schemes/bookmarked',
  },

  // AI Assistant
  AI: {
    CHAT: '/ai/chat',
  },

  // Directory
  DIRECTORY: {
    OFFICES:   '/directory/offices',
    SCHOOLS:   '/directory/schools',
    HOSPITALS: '/directory/hospitals',
    STAFF:     '/directory/staff',
  },

  // Notifications
  NOTIFICATIONS: {
    LIST:         '/notifications',
    READ:         '/notifications/:id/read',
    READ_ALL:     '/notifications/read-all',
    PUSH_TOKEN:   '/notifications/push-token',
  },

  // Dashboard
  DASHBOARD: {
    STATS:   '/dashboard/stats',
    WEATHER: '/dashboard/weather',
  },
} as const;
