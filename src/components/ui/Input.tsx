import React, { useState, forwardRef } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@hooks/useTheme';

const AnimatedView = Animated.createAnimatedComponent(View);

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
  containerStyle?: ViewStyle;
  required?: boolean;
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      error,
      hint,
      leftIcon,
      rightIcon,
      onRightIconPress,
      containerStyle,
      required,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const { colors, radius, fonts } = useTheme();
    const [isFocused, setIsFocused] = useState(false);
    const focusAnim = useSharedValue(0);

    const borderStyle = useAnimatedStyle(() => ({
      borderColor: interpolateColor(
        focusAnim.value,
        [0, 1],
        [error ? colors.error : colors.inputBorder, colors.inputFocus]
      ),
    }));

    const handleFocus = (e: Parameters<NonNullable<TextInputProps['onFocus']>>[0]) => {
      setIsFocused(true);
      focusAnim.value = withTiming(1, { duration: 200 });
      onFocus?.(e);
    };

    const handleBlur = (e: Parameters<NonNullable<TextInputProps['onBlur']>>[0]) => {
      setIsFocused(false);
      focusAnim.value = withTiming(0, { duration: 200 });
      onBlur?.(e);
    };

    return (
      <View style={[{ gap: 6 }, containerStyle]}>
        {label && (
          <View style={{ flexDirection: 'row', gap: 2 }}>
            <Text
              style={{
                fontSize: 13,
                fontFamily: fonts.medium,
                color: colors.textSecondary,
              }}
            >
              {label}
            </Text>
            {required && (
              <Text style={{ color: colors.error, fontSize: 13 }}>*</Text>
            )}
          </View>
        )}

        <AnimatedView
          style={[
            {
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: colors.inputBg,
              borderRadius: radius.lg,
              borderWidth: 1.5,
              paddingHorizontal: 14,
              height: 52,
            },
            borderStyle,
          ]}
        >
          {leftIcon && (
            <Ionicons
              name={leftIcon as any}
              size={18}
              color={isFocused ? colors.inputFocus : colors.iconMuted}
              style={{ marginRight: 8 }}
            />
          )}

          <TextInput
            ref={ref}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholderTextColor={colors.placeholder}
            style={{
              flex: 1,
              fontSize: 15,
              fontFamily: fonts.regular,
              color: colors.text,
              padding: 0,
            }}
            {...props}
          />

          {rightIcon && (
            <TouchableOpacity onPress={onRightIconPress} hitSlop={8}>
              <Ionicons
                name={rightIcon as any}
                size={18}
                color={colors.iconMuted}
              />
            </TouchableOpacity>
          )}
        </AnimatedView>

        {error && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Ionicons name="alert-circle" size={12} color={colors.error} />
            <Text
              style={{
                fontSize: 12,
                fontFamily: fonts.regular,
                color: colors.error,
              }}
            >
              {error}
            </Text>
          </View>
        )}

        {hint && !error && (
          <Text
            style={{
              fontSize: 12,
              fontFamily: fonts.regular,
              color: colors.textTertiary,
            }}
          >
            {hint}
          </Text>
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';
