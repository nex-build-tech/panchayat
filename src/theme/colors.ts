export const palette = {
  // Primary Greens
  green50:  '#e8f5ee',
  green100: '#c6e8d2',
  green200: '#9dd5b2',
  green300: '#6dc28e',
  green400: '#45b172',
  green500: '#1a9f56',
  green600: '#12914c',
  green700: '#0F4C35',
  green800: '#0a3526',
  green900: '#051e15',

  // Saffron Accents
  saffron50:  '#fff8e6',
  saffron100: '#ffedb8',
  saffron200: '#ffe088',
  saffron300: '#ffd055',
  saffron400: '#ffc228',
  saffron500: '#FFB300',
  saffron600: '#e6a000',
  saffron700: '#cc8e00',

  // Blues
  blue50:  '#eff6ff',
  blue100: '#dbeafe',
  blue500: '#3b82f6',
  blue600: '#2563eb',
  blue700: '#1d4ed8',

  // Neutrals
  white:    '#ffffff',
  black:    '#000000',
  gray50:   '#f9fafb',
  gray100:  '#f3f4f6',
  gray200:  '#e5e7eb',
  gray300:  '#d1d5db',
  gray400:  '#9ca3af',
  gray500:  '#6b7280',
  gray600:  '#4b5563',
  gray700:  '#374151',
  gray800:  '#1f2937',
  gray900:  '#111827',

  // Semantic
  success: '#22c55e',
  warning: '#f59e0b',
  error:   '#ef4444',
  info:    '#3b82f6',

  // Dark surfaces
  darkBg:      '#080d15',
  darkSurface: '#0d1520',
  darkCard:    '#131f2e',
  darkBorder:  '#1a2d40',
  darkMuted:   '#1e3048',

  // Transparent
  transparent: 'transparent',
} as const;

export const lightColors = {
  // Backgrounds
  background:       palette.gray50,
  backgroundSecond: palette.white,
  surface:          palette.white,
  card:             palette.white,
  cardAlt:          palette.green50,
  overlay:          'rgba(255,255,255,0.85)',

  // Borders
  border:           palette.gray200,
  borderLight:      palette.gray100,
  divider:          palette.gray100,

  // Text
  text:             palette.gray900,
  textSecondary:    palette.gray500,
  textTertiary:     palette.gray400,
  textInverse:      palette.white,
  textMuted:        palette.gray400,

  // Brand
  primary:          palette.green700,
  primaryLight:     palette.green500,
  primaryMuted:     palette.green50,
  primaryText:      palette.white,

  accent:           palette.saffron500,
  accentLight:      palette.saffron100,
  accentMuted:      palette.saffron50,
  accentText:       palette.gray900,

  // Status
  success:          palette.success,
  successBg:        '#dcfce7',
  warning:          palette.warning,
  warningBg:        '#fef3c7',
  error:            palette.error,
  errorBg:          '#fee2e2',
  info:             palette.info,
  infoBg:           '#dbeafe',

  // Icon
  icon:             palette.gray600,
  iconMuted:        palette.gray400,
  iconActive:       palette.green700,

  // Tab bar
  tabBar:           palette.white,
  tabBarBorder:     palette.gray100,
  tabActive:        palette.green700,
  tabInactive:      palette.gray400,

  // Input
  inputBg:          palette.gray50,
  inputBorder:      palette.gray200,
  inputFocus:       palette.green500,
  placeholder:      palette.gray400,

  // Gradient stops
  gradientStart:    palette.green700,
  gradientMid:      palette.green500,
  gradientEnd:      palette.green400,
} as const;

export const darkColors = {
  // Backgrounds
  background:       palette.darkBg,
  backgroundSecond: palette.darkSurface,
  surface:          palette.darkSurface,
  card:             palette.darkCard,
  cardAlt:          '#0e1e2c',
  overlay:          'rgba(8,13,21,0.9)',

  // Borders
  border:           palette.darkBorder,
  borderLight:      palette.darkMuted,
  divider:          palette.darkBorder,

  // Text
  text:             '#f0f6ff',
  textSecondary:    '#8ba8c4',
  textTertiary:     '#5a7a96',
  textInverse:      palette.gray900,
  textMuted:        '#4a6a84',

  // Brand
  primary:          palette.green500,
  primaryLight:     palette.green400,
  primaryMuted:     '#0d2820',
  primaryText:      palette.white,

  accent:           palette.saffron400,
  accentLight:      '#3d2e00',
  accentMuted:      '#1e1700',
  accentText:       palette.white,

  // Status
  success:          '#4ade80',
  successBg:        '#052e16',
  warning:          '#fbbf24',
  warningBg:        '#1c1200',
  error:            '#f87171',
  errorBg:          '#1f0606',
  info:             '#60a5fa',
  infoBg:           '#0c1a3d',

  // Icon
  icon:             '#8ba8c4',
  iconMuted:        '#4a6a84',
  iconActive:       palette.green400,

  // Tab bar
  tabBar:           palette.darkCard,
  tabBarBorder:     palette.darkBorder,
  tabActive:        palette.green400,
  tabInactive:      '#4a6a84',

  // Input
  inputBg:          palette.darkCard,
  inputBorder:      palette.darkBorder,
  inputFocus:       palette.green500,
  placeholder:      '#4a6a84',

  // Gradient stops
  gradientStart:    '#0a2a1e',
  gradientMid:      '#0F4C35',
  gradientEnd:      '#1a9f56',
} as const;

export type ColorToken = keyof typeof lightColors;
export type Colors = typeof lightColors;
