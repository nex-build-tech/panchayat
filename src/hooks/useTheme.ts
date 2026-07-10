import { useColorScheme } from 'react-native';
import { useThemeStore } from '@store/themeStore';
import { lightTheme, darkTheme } from '@theme/index';
import { COLOR_THEMES } from '@theme/colorThemes';

export const useTheme = () => {
  const { theme, isDark, setIsDark, toggleTheme, language, setLanguage, colorTheme, setColorTheme } = useThemeStore();
  const systemScheme = useColorScheme();

  const resolvedDark = theme === 'system'
    ? systemScheme === 'dark'
    : theme === 'dark';

  const baseTheme = resolvedDark ? darkTheme : lightTheme;
  const accent    = COLOR_THEMES[colorTheme][resolvedDark ? 'dark' : 'light'];

  // Merge the accent overrides into the base colour tokens
  const colors = {
    ...baseTheme.colors,
    primary:      accent.primary,
    primaryLight: accent.primaryLight,
    primaryMuted: accent.primaryMuted,
    accent:       accent.accent,
    accentLight:  accent.accentLight,
    accentMuted:  accent.accentMuted,
    tabActive:    accent.tabActive,
    inputFocus:   accent.inputFocus,
    iconActive:   accent.iconActive,
  };

  // Gradient overrides
  const gradients = {
    ...baseTheme.gradients,
    primary:     [accent.primaryDark, accent.primary, accent.primaryLight] as [string, string, string],
    dashHeader:  accent.headerGrad,
    splashGrad:  accent.splashGrad,
  };

  return {
    theme: { ...baseTheme, colors, gradients },
    isDark: resolvedDark,
    themeMode: theme,
    colors,
    fonts: baseTheme.fonts,
    fontSize: baseTheme.fontSize,
    spacing: baseTheme.spacing,
    radius: baseTheme.radius,
    shadow: baseTheme.shadow,
    gradients,
    language,
    colorTheme,
    accentConfig: accent,
    setIsDark,
    toggleTheme,
    setLanguage,
    setColorTheme,
  };
};
