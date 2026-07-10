/**
 * Color Themes for Smart Gram Panchayat
 * Each theme defines primary, accent, gradient colours for light and dark modes.
 */

export type ColorThemeKey =
  | 'forestGreen'
  | 'oceanBlue'
  | 'royalPurple'
  | 'saffronGold'
  | 'crimsonRed'
  | 'midnightTeal'
  | 'nerleGreen'
  | 'koleWine'
  | 'yewalewadiBlueTeal';

export interface ThemeAccent {
  // Brand
  primary:       string;
  primaryLight:  string;
  primaryMuted:  string;
  primaryDark:   string;
  // Accent
  accent:        string;
  accentLight:   string;
  accentMuted:   string;
  // Splash gradient (3 stops)
  splashGrad:    [string, string, string];
  // Header gradient
  headerGrad:    [string, string];
  // Tab active colour
  tabActive:     string;
  // Input focus
  inputFocus:    string;
  // Icon active
  iconActive:    string;
}

export interface ThemeAccentSet {
  light: ThemeAccent;
  dark:  ThemeAccent;
  label: string;
  emoji: string;
}

export const COLOR_THEMES: Record<ColorThemeKey, ThemeAccentSet> = {
  forestGreen: {
    label: 'Forest Green',
    emoji: '🌿',
    light: {
      primary:      '#0F4C35',
      primaryLight: '#1a9f56',
      primaryMuted: '#e8f5ee',
      primaryDark:  '#051e15',
      accent:       '#FFB300',
      accentLight:  '#fff8e6',
      accentMuted:  '#ffedb8',
      splashGrad:   ['#051e15', '#0F4C35', '#1a9f56'],
      headerGrad:   ['#0a2a1e', '#0F4C35'],
      tabActive:    '#0F4C35',
      inputFocus:   '#1a9f56',
      iconActive:   '#0F4C35',
    },
    dark: {
      primary:      '#1a9f56',
      primaryLight: '#4ade80',
      primaryMuted: '#0d2820',
      primaryDark:  '#051e15',
      accent:       '#ffc228',
      accentLight:  '#3d2e00',
      accentMuted:  '#1e1700',
      splashGrad:   ['#020d08', '#062215', '#0F4C35'],
      headerGrad:   ['#020d08', '#062215'],
      tabActive:    '#1a9f56',
      inputFocus:   '#1a9f56',
      iconActive:   '#1a9f56',
    },
  },

  oceanBlue: {
    label: 'Ocean Blue',
    emoji: '🌊',
    light: {
      primary:      '#1a56a8',
      primaryLight: '#2b7cd3',
      primaryMuted: '#e8f1fb',
      primaryDark:  '#0c2d5e',
      accent:       '#00c6ae',
      accentLight:  '#e0faf7',
      accentMuted:  '#b3f0ea',
      splashGrad:   ['#061428', '#1a56a8', '#2b7cd3'],
      headerGrad:   ['#0c2d5e', '#1a56a8'],
      tabActive:    '#1a56a8',
      inputFocus:   '#2b7cd3',
      iconActive:   '#1a56a8',
    },
    dark: {
      primary:      '#2b7cd3',
      primaryLight: '#60a5fa',
      primaryMuted: '#0d1f3c',
      primaryDark:  '#061428',
      accent:       '#00e5cc',
      accentLight:  '#003d36',
      accentMuted:  '#001a17',
      splashGrad:   ['#020810', '#061428', '#1a56a8'],
      headerGrad:   ['#020810', '#061428'],
      tabActive:    '#2b7cd3',
      inputFocus:   '#2b7cd3',
      iconActive:   '#2b7cd3',
    },
  },

  royalPurple: {
    label: 'Royal Purple',
    emoji: '👑',
    light: {
      primary:      '#6d28d9',
      primaryLight: '#8b5cf6',
      primaryMuted: '#f3eeff',
      primaryDark:  '#3b1488',
      accent:       '#ec4899',
      accentLight:  '#fce7f3',
      accentMuted:  '#fbcfe8',
      splashGrad:   ['#1e0644', '#6d28d9', '#8b5cf6'],
      headerGrad:   ['#3b1488', '#6d28d9'],
      tabActive:    '#6d28d9',
      inputFocus:   '#8b5cf6',
      iconActive:   '#6d28d9',
    },
    dark: {
      primary:      '#8b5cf6',
      primaryLight: '#a78bfa',
      primaryMuted: '#1a0d38',
      primaryDark:  '#0f0620',
      accent:       '#f472b6',
      accentLight:  '#3d0a25',
      accentMuted:  '#1e0512',
      splashGrad:   ['#08021a', '#1e0644', '#6d28d9'],
      headerGrad:   ['#08021a', '#1e0644'],
      tabActive:    '#8b5cf6',
      inputFocus:   '#8b5cf6',
      iconActive:   '#8b5cf6',
    },
  },

  saffronGold: {
    label: 'Saffron Gold',
    emoji: '✨',
    light: {
      primary:      '#b45309',
      primaryLight: '#d97706',
      primaryMuted: '#fffbeb',
      primaryDark:  '#78350f',
      accent:       '#dc2626',
      accentLight:  '#fef2f2',
      accentMuted:  '#fee2e2',
      splashGrad:   ['#3a1a00', '#b45309', '#f59e0b'],
      headerGrad:   ['#78350f', '#b45309'],
      tabActive:    '#b45309',
      inputFocus:   '#d97706',
      iconActive:   '#b45309',
    },
    dark: {
      primary:      '#f59e0b',
      primaryLight: '#fbbf24',
      primaryMuted: '#2d1800',
      primaryDark:  '#1a0d00',
      accent:       '#ef4444',
      accentLight:  '#3d0505',
      accentMuted:  '#1f0303',
      splashGrad:   ['#100800', '#3a1a00', '#b45309'],
      headerGrad:   ['#100800', '#3a1a00'],
      tabActive:    '#f59e0b',
      inputFocus:   '#f59e0b',
      iconActive:   '#f59e0b',
    },
  },

  crimsonRed: {
    label: 'Crimson Red',
    emoji: '🔴',
    light: {
      primary:      '#b91c1c',
      primaryLight: '#ef4444',
      primaryMuted: '#fff1f2',
      primaryDark:  '#7f1d1d',
      accent:       '#f97316',
      accentLight:  '#fff7ed',
      accentMuted:  '#fed7aa',
      splashGrad:   ['#2d0000', '#b91c1c', '#ef4444'],
      headerGrad:   ['#7f1d1d', '#b91c1c'],
      tabActive:    '#b91c1c',
      inputFocus:   '#ef4444',
      iconActive:   '#b91c1c',
    },
    dark: {
      primary:      '#ef4444',
      primaryLight: '#f87171',
      primaryMuted: '#280808',
      primaryDark:  '#180303',
      accent:       '#fb923c',
      accentLight:  '#3d1500',
      accentMuted:  '#1f0a00',
      splashGrad:   ['#0a0000', '#2d0000', '#b91c1c'],
      headerGrad:   ['#0a0000', '#2d0000'],
      tabActive:    '#ef4444',
      inputFocus:   '#ef4444',
      iconActive:   '#ef4444',
    },
  },

  midnightTeal: {
    label: 'Midnight Teal',
    emoji: '🌙',
    light: {
      primary:      '#0f766e',
      primaryLight: '#14b8a6',
      primaryMuted: '#f0fdfb',
      primaryDark:  '#134e4a',
      accent:       '#7c3aed',
      accentLight:  '#f3eeff',
      accentMuted:  '#ede9fe',
      splashGrad:   ['#022c2a', '#0f766e', '#14b8a6'],
      headerGrad:   ['#134e4a', '#0f766e'],
      tabActive:    '#0f766e',
      inputFocus:   '#14b8a6',
      iconActive:   '#0f766e',
    },
    dark: {
      primary:      '#14b8a6',
      primaryLight: '#2dd4bf',
      primaryMuted: '#022a26',
      primaryDark:  '#011410',
      accent:       '#a78bfa',
      accentLight:  '#1e0d3d',
      accentMuted:  '#0f0620',
      splashGrad:   ['#000d0b', '#022c2a', '#0f766e'],
      headerGrad:   ['#000d0b', '#022c2a'],
      tabActive:    '#14b8a6',
      inputFocus:   '#14b8a6',
      iconActive:   '#14b8a6',
    },
  },

  // ── Village-specific themes ──────────────────────────────────────

  nerleGreen: {
    label: 'Nerle Green',
    emoji: '🌾',
    light: {
      primary:      '#33691e',
      primaryLight: '#558b2f',
      primaryMuted: '#f1f8e9',
      primaryDark:  '#1b5e20',
      accent:       '#e65100',
      accentLight:  '#fbe9e7',
      accentMuted:  '#ffccbc',
      splashGrad:   ['#0c2100', '#33691e', '#558b2f'],
      headerGrad:   ['#1b5e20', '#33691e'],
      tabActive:    '#33691e',
      inputFocus:   '#558b2f',
      iconActive:   '#33691e',
    },
    dark: {
      primary:      '#558b2f',
      primaryLight: '#8bc34a',
      primaryMuted: '#0e1f05',
      primaryDark:  '#071003',
      accent:       '#ff6d00',
      accentLight:  '#3d1400',
      accentMuted:  '#1e0a00',
      splashGrad:   ['#040d02', '#0c2100', '#33691e'],
      headerGrad:   ['#040d02', '#0c2100'],
      tabActive:    '#558b2f',
      inputFocus:   '#558b2f',
      iconActive:   '#558b2f',
    },
  },

  koleWine: {
    label: 'Kole Wine',
    emoji: '🍇',
    light: {
      primary:      '#880e4f',
      primaryLight: '#ad1457',
      primaryMuted: '#fce4ec',
      primaryDark:  '#560027',
      accent:       '#f9a825',
      accentLight:  '#fff8e1',
      accentMuted:  '#ffecb3',
      splashGrad:   ['#1a0015', '#880e4f', '#ad1457'],
      headerGrad:   ['#560027', '#880e4f'],
      tabActive:    '#880e4f',
      inputFocus:   '#ad1457',
      iconActive:   '#880e4f',
    },
    dark: {
      primary:      '#ad1457',
      primaryLight: '#e91e63',
      primaryMuted: '#2a0016',
      primaryDark:  '#14000b',
      accent:       '#ffc107',
      accentLight:  '#3d2900',
      accentMuted:  '#1e1500',
      splashGrad:   ['#080004', '#1a0015', '#880e4f'],
      headerGrad:   ['#080004', '#1a0015'],
      tabActive:    '#ad1457',
      inputFocus:   '#ad1457',
      iconActive:   '#ad1457',
    },
  },

  yewalewadiBlueTeal: {
    label: 'Yewalewadi Blue',
    emoji: '💧',
    light: {
      primary:      '#01579b',
      primaryLight: '#0277bd',
      primaryMuted: '#e1f5fe',
      primaryDark:  '#003c6e',
      accent:       '#43a047',
      accentLight:  '#e8f5e9',
      accentMuted:  '#c8e6c9',
      splashGrad:   ['#001929', '#01579b', '#0277bd'],
      headerGrad:   ['#003c6e', '#01579b'],
      tabActive:    '#01579b',
      inputFocus:   '#0277bd',
      iconActive:   '#01579b',
    },
    dark: {
      primary:      '#0277bd',
      primaryLight: '#29b6f6',
      primaryMuted: '#00111f',
      primaryDark:  '#000b14',
      accent:       '#66bb6a',
      accentLight:  '#0a2010',
      accentMuted:  '#051009',
      splashGrad:   ['#00060d', '#001929', '#01579b'],
      headerGrad:   ['#00060d', '#001929'],
      tabActive:    '#0277bd',
      inputFocus:   '#0277bd',
      iconActive:   '#0277bd',
    },
  },
};
