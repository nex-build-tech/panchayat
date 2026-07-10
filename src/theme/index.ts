export * from './colors';
export * from './typography';
export * from './spacing';
export * from './gradients';

import { lightColors, darkColors } from './colors';
import { fontFamily, fontSize, textStyles } from './typography';
import { spacing, radius, shadow } from './spacing';
import { gradients } from './gradients';

export const lightTheme = {
  colors: lightColors,
  fonts:  fontFamily,
  fontSize,
  textStyles,
  spacing,
  radius,
  shadow,
  gradients,
  dark: false,
} as const;

export const darkTheme = {
  colors: darkColors,
  fonts:  fontFamily,
  fontSize,
  textStyles,
  spacing,
  radius,
  shadow,
  gradients,
  dark: true,
} as const;

export type Theme = typeof lightTheme;
export type AppTheme = 'light' | 'dark' | 'system';
