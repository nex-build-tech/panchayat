export const fontFamily = {
  regular:   'Poppins_400Regular',
  medium:    'Poppins_500Medium',
  semiBold:  'Poppins_600SemiBold',
  bold:      'Poppins_700Bold',
  extraBold: 'Poppins_800ExtraBold',
  mono:      'SpaceMono_400Regular',
} as const;

export const fontSize = {
  xs:   10,
  sm:   12,
  base: 14,
  md:   16,
  lg:   18,
  xl:   20,
  '2xl': 24,
  '3xl': 28,
  '4xl': 32,
  '5xl': 40,
  '6xl': 48,
} as const;

export const lineHeight = {
  tight:  1.2,
  snug:   1.35,
  normal: 1.5,
  relaxed:1.65,
  loose:  2,
} as const;

export const fontWeight = {
  regular:  '400' as const,
  medium:   '500' as const,
  semiBold: '600' as const,
  bold:     '700' as const,
  extraBold:'800' as const,
} as const;

export const textStyles = {
  displayLarge: {
    fontFamily: fontFamily.bold,
    fontSize:   fontSize['5xl'],
    lineHeight: fontSize['5xl'] * lineHeight.tight,
    letterSpacing: -1,
  },
  displayMedium: {
    fontFamily: fontFamily.bold,
    fontSize:   fontSize['4xl'],
    lineHeight: fontSize['4xl'] * lineHeight.tight,
    letterSpacing: -0.5,
  },
  displaySmall: {
    fontFamily: fontFamily.bold,
    fontSize:   fontSize['3xl'],
    lineHeight: fontSize['3xl'] * lineHeight.tight,
  },
  headingLarge: {
    fontFamily: fontFamily.semiBold,
    fontSize:   fontSize['2xl'],
    lineHeight: fontSize['2xl'] * lineHeight.snug,
  },
  headingMedium: {
    fontFamily: fontFamily.semiBold,
    fontSize:   fontSize.xl,
    lineHeight: fontSize.xl * lineHeight.snug,
  },
  headingSmall: {
    fontFamily: fontFamily.semiBold,
    fontSize:   fontSize.lg,
    lineHeight: fontSize.lg * lineHeight.snug,
  },
  bodyLarge: {
    fontFamily: fontFamily.regular,
    fontSize:   fontSize.md,
    lineHeight: fontSize.md * lineHeight.normal,
  },
  bodyMedium: {
    fontFamily: fontFamily.regular,
    fontSize:   fontSize.base,
    lineHeight: fontSize.base * lineHeight.normal,
  },
  bodySmall: {
    fontFamily: fontFamily.regular,
    fontSize:   fontSize.sm,
    lineHeight: fontSize.sm * lineHeight.normal,
  },
  labelLarge: {
    fontFamily: fontFamily.medium,
    fontSize:   fontSize.md,
    lineHeight: fontSize.md * lineHeight.snug,
    letterSpacing: 0.1,
  },
  labelMedium: {
    fontFamily: fontFamily.medium,
    fontSize:   fontSize.base,
    lineHeight: fontSize.base * lineHeight.snug,
    letterSpacing: 0.1,
  },
  labelSmall: {
    fontFamily: fontFamily.medium,
    fontSize:   fontSize.xs,
    lineHeight: fontSize.xs * lineHeight.snug,
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
  },
  caption: {
    fontFamily: fontFamily.regular,
    fontSize:   fontSize.xs,
    lineHeight: fontSize.xs * lineHeight.normal,
  },
  button: {
    fontFamily: fontFamily.semiBold,
    fontSize:   fontSize.base,
    lineHeight: fontSize.base * lineHeight.snug,
    letterSpacing: 0.25,
  },
} as const;
