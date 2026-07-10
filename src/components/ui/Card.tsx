import React from 'react';
import {
  View,
  TouchableOpacity,
  type ViewStyle,
  type TouchableOpacityProps,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useTheme } from '@hooks/useTheme';

export type CardVariant = 'default' | 'elevated' | 'gradient' | 'glass' | 'outlined' | 'flat';

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  gradient?: string[];
  style?: ViewStyle;
  onPress?: () => void;
  padding?: number;
  radius?: number;
  testID?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  gradient,
  style,
  onPress,
  padding = 16,
  radius: radiusProp,
  testID,
}) => {
  const { colors, shadow, isDark, radius } = useTheme();
  const br = radiusProp ?? radius['2xl'];

  const baseStyle: ViewStyle = {
    borderRadius: br,
    padding,
    overflow: 'hidden',
  };

  const variantStyles: Record<CardVariant, ViewStyle> = {
    default: {
      backgroundColor: colors.card,
      ...shadow.sm,
    },
    elevated: {
      backgroundColor: colors.card,
      ...shadow.md,
    },
    gradient: {
      ...shadow.md,
    },
    glass: {
      borderWidth: 1,
      borderColor: isDark
        ? 'rgba(255,255,255,0.08)'
        : 'rgba(255,255,255,0.6)',
    },
    outlined: {
      backgroundColor: colors.card,
      borderWidth: 1.5,
      borderColor: colors.border,
    },
    flat: {
      backgroundColor: colors.surface,
    },
  };

  const content = (
    <View style={[baseStyle, variantStyles[variant], style]}>
      {children}
    </View>
  );

  if (variant === 'gradient' && gradient) {
    const inner = (
      <LinearGradient
        colors={gradient as [string, string]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[baseStyle, variantStyles.gradient, style]}
      >
        {children}
      </LinearGradient>
    );
    if (onPress) {
      return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.88} testID={testID}>
          {inner}
        </TouchableOpacity>
      );
    }
    return inner;
  }

  if (variant === 'glass') {
    const inner = (
      <BlurView
        intensity={isDark ? 20 : 60}
        tint={isDark ? 'dark' : 'light'}
        style={[baseStyle, variantStyles.glass, style]}
      >
        {children}
      </BlurView>
    );
    if (onPress) {
      return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.88} testID={testID}>
          {inner}
        </TouchableOpacity>
      );
    }
    return inner;
  }

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.88} testID={testID}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};
