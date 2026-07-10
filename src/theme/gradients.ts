export const gradients = {
  // Primary brand gradients
  primary:       ['#0F4C35', '#1a9f56'] as string[],
  primaryDeep:   ['#051e15', '#0F4C35', '#1a9f56'] as string[],
  primaryLight:  ['#1a9f56', '#45b172', '#6dc28e'] as string[],

  // Saffron / accent
  saffron:       ['#FFB300', '#ffd055'] as string[],
  saffronWarm:   ['#e6a000', '#FFB300', '#ffc228'] as string[],

  // Hero / splash gradients
  heroGreen:     ['#051e15', '#0F4C35', '#1a9f56'] as string[],
  heroGreenDark: ['#000000', '#051e15', '#0a3526'] as string[],

  // Card gradients
  cardGreen:     ['rgba(15,76,53,0.95)', 'rgba(26,159,86,0.85)'] as string[],
  cardSaffron:   ['rgba(230,160,0,0.95)', 'rgba(255,179,0,0.85)'] as string[],
  cardBlue:      ['rgba(29,78,216,0.95)', 'rgba(59,130,246,0.85)'] as string[],
  cardPurple:    ['rgba(109,40,217,0.95)', 'rgba(139,92,246,0.85)'] as string[],
  cardRed:       ['rgba(185,28,28,0.95)', 'rgba(239,68,68,0.85)'] as string[],

  // Glass / overlay
  glassLight:    ['rgba(255,255,255,0.12)', 'rgba(255,255,255,0.04)'] as string[],
  glassDark:     ['rgba(0,0,0,0.4)', 'rgba(0,0,0,0.2)'] as string[],

  // Status
  success:       ['#16a34a', '#22c55e'] as string[],
  warning:       ['#d97706', '#f59e0b'] as string[],
  error:         ['#dc2626', '#ef4444'] as string[],
  info:          ['#1d4ed8', '#3b82f6'] as string[],

  // Mesh / iridescent
  meshGreen:     ['#0F4C35', '#045e38', '#1a9f56', '#FFB300'] as string[],

  // Dashboard header
  dashHeader:    ['#0a2a1e', '#0F4C35'] as string[],
  dashHeaderDark:['#000000', '#051e15'] as string[],

  // Splash (overridden by active color theme at runtime)
  splashGrad:    ['#051e15', '#0F4C35', '#1a9f56'] as string[],

  // Transparent helpers
  fadeTop:       ['rgba(0,0,0,0)', 'rgba(0,0,0,0.6)'] as string[],
  fadeBottom:    ['rgba(0,0,0,0.6)', 'rgba(0,0,0,0)'] as string[],
} as const;

export const gradientLocations = {
  twoStop:   [0, 1] as number[],
  threeStop: [0, 0.5, 1] as number[],
  fourStop:  [0, 0.33, 0.66, 1] as number[],
  topHeavy:  [0, 0.3, 1] as number[],
  bottomHeavy: [0, 0.7, 1] as number[],
} as const;
