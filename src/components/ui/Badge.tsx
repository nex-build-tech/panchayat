import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@hooks/useTheme';

export type BadgeVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'saffron'
  | 'outline';

export type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'primary',
  size = 'md',
  dot = false,
}) => {
  const { colors } = useTheme();

  const variantConfig: Record<BadgeVariant, { bg: string; text: string; border?: string }> = {
    primary:   { bg: colors.primaryMuted, text: colors.primary },
    secondary: { bg: colors.surface,      text: colors.textSecondary, border: colors.border },
    success:   { bg: colors.successBg,    text: colors.success },
    warning:   { bg: colors.warningBg,    text: colors.warning },
    error:     { bg: colors.errorBg,      text: colors.error },
    info:      { bg: colors.infoBg,       text: colors.info },
    saffron:   { bg: colors.accentMuted,  text: colors.accent },
    outline:   { bg: 'transparent',       text: colors.primary, border: colors.primary },
  };

  const sizeConfig: Record<BadgeSize, { px: number; py: number; fontSize: number }> = {
    sm: { px: 6,  py: 2, fontSize: 10 },
    md: { px: 10, py: 4, fontSize: 12 },
    lg: { px: 14, py: 6, fontSize: 13 },
  };

  const vc = variantConfig[variant];
  const sc = sizeConfig[size];

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: vc.bg,
        borderRadius: 999,
        paddingHorizontal: sc.px,
        paddingVertical: sc.py,
        borderWidth: vc.border ? 1 : 0,
        borderColor: vc.border,
        alignSelf: 'flex-start',
      }}
    >
      {dot && (
        <View
          style={{
            width: 5,
            height: 5,
            borderRadius: 999,
            backgroundColor: vc.text,
          }}
        />
      )}
      <Text
        style={{
          fontSize: sc.fontSize,
          fontFamily: 'Poppins_600SemiBold',
          color: vc.text,
          letterSpacing: 0.2,
        }}
      >
        {label}
      </Text>
    </View>
  );
};
