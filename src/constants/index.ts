export const APP_NAME = 'Smart Gram Panchayat';
export const APP_VERSION = '1.0.0';

export const VILLAGE_INFO = {
  name:     'आंबोली',
  nameEn:   'Amboli',
  taluka:   'सावंतवाडी',
  district: 'सिंधुदुर्ग',
  state:    'Maharashtra',
  pincode:  '416510',
};

export const ANIMATION_DURATION = {
  fast:   150,
  normal: 250,
  slow:   400,
  spring: 600,
} as const;

export const QUERY_KEYS = {
  dashboard:      ['dashboard'],
  stats:          ['stats'],
  announcements:  ['announcements'],
  myComplaints:   ['complaints', 'my'],
  allComplaints:  ['complaints', 'all'],
  notices:        ['notices'],
  payments:       ['payments'],
  dues:           ['payments', 'dues'],
  schemes:        ['schemes'],
  gramSabha:      ['gram-sabha'],
  meetings:       ['gram-sabha', 'meetings'],
  profile:        ['profile'],
  notifications:  ['notifications'],
  directory:      ['directory'],
  weather:        ['weather'],
} as const;

export const STORAGE_KEYS = {
  AUTH:          'auth-storage',
  THEME:         'theme-storage',
  NOTIFICATIONS: 'notification-storage',
} as const;

export const PAGINATION = {
  DEFAULT_LIMIT: 20,
  DEFAULT_PAGE:  1,
} as const;
