import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  View,
  type TouchableOpacityProps,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@hooks/useTheme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'saffron';
export type ButtonSize    = 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  label: string;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  gradient?: boolean;
  haptic?: boolean;
  /** Extra styles applied to the outer container (TouchableOpacity wrapper) */
  style?: TouchableOpacityProps['style'];
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  label,
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  gradient = false,
  haptic = true,
  disabled,
  onPress,
  style: containerStyle,
  ...props
}) => {
  const { colors, gradients, radius } = useTheme();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15, stiffness: 400 });
    if (haptic) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  };

  const sizeStyles: Record<ButtonSize, { height: number; px: number; textSize: number; iconSize: number }> = {
    sm: { height: 36, px: 14, textSize: 13, iconSize: 16 },
    md: { height: 48, px: 20, textSize: 15, iconSize: 18 },
    lg: { height: 56, px: 24, textSize: 16, iconSize: 20 },
    xl: { height: 64, px: 28, textSize: 18, iconSize: 22 },
  };

  const { height, px, textSize } = sizeStyles[size];

  const variantConfig: Record<ButtonVariant, {
    bg: string; text: string; border?: string; gradient?: string[];
  }> = {
    primary:   { bg: colors.primary, text: colors.primaryText, gradient: gradients.primary },
    secondary: { bg: colors.surface, text: colors.text, border: colors.border },
    outline:   { bg: 'transparent', text: colors.primary, border: colors.primary },
    ghost:     { bg: 'transparent', text: colors.primary },
    danger:    { bg: colors.error, text: '#fff' },
    saffron:   { bg: colors.accent, text: colors.accentText, gradient: gradients.saffron },
  };

  const vc = variantConfig[variant];
  const isGradient = gradient && !!vc.gradient;
  const isDisabled  = disabled || isLoading;

  const inner = (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingHorizontal: isGradient ? 0 : px,
        height: isGradient ? height : undefined,
      }}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={vc.text} />
      ) : (
        <>
          {leftIcon}
          <Text
            style={{
              fontSize: textSize,
              fontFamily: 'Poppins_600SemiBold',
              color: vc.text,
              letterSpacing: 0.2,
            }}
          >
            {label}
          </Text>
          {rightIcon}
        </>
      )}
    </View>
  );

  return (
    <AnimatedTouchable
      activeOpacity={0.85}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isDisabled}
      style={[
        animStyle,
        {
          width: fullWidth ? '100%' : undefined,
          opacity: isDisabled ? 0.55 : 1,
        },
        containerStyle,
      ]}
      {...props}
    >
      {isGradient ? (
        <LinearGradient
          colors={vc.gradient as [string, string]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            height,
            borderRadius: radius.xl,
            paddingHorizontal: px,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {inner}
        </LinearGradient>
      ) : (
        <View
          style={{
            height,
            borderRadius: radius.xl,
            backgroundColor: vc.bg,
            borderWidth: vc.border ? 1.5 : 0,
            borderColor: vc.border,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: px,
          }}
        >
          {inner}
        </View>
      )}
    </AnimatedTouchable>
  );
};
