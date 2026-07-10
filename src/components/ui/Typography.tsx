import React from 'react';
import { Text, type TextProps } from 'react-native';
import { useTheme } from '@hooks/useTheme';

type TypographyVariant =
  | 'displayLarge'  | 'displayMedium' | 'displaySmall'
  | 'headingLarge'  | 'headingMedium' | 'headingSmall'
  | 'bodyLarge'     | 'bodyMedium'    | 'bodySmall'
  | 'labelLarge'    | 'labelMedium'   | 'labelSmall'
  | 'caption';

interface TypographyProps extends TextProps {
  variant?: TypographyVariant;
  color?: string;
  align?: 'left' | 'center' | 'right';
  children: React.ReactNode;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'bodyMedium',
  color,
  align = 'left',
  style,
  children,
  ...props
}) => {
  const { colors, theme } = useTheme();
  const ts = (theme as any).textStyles?.[variant] ?? {};

  return (
    <Text
      style={[
        ts,
        {
          color: color ?? colors.text,
          textAlign: align,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};
