import React from 'react';
import { View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from './Button';
import { useTheme } from '@hooks/useTheme';

interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  illustration?: number;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'document-outline',
  title,
  description,
  actionLabel,
  onAction,
}) => {
  const { colors, fonts } = useTheme();

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
        gap: 12,
      }}
    >
      <View
        style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: colors.primaryMuted,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 8,
        }}
      >
        <Ionicons name={icon as any} size={36} color={colors.primary} />
      </View>

      <Text
        style={{
          fontSize: 18,
          fontFamily: fonts.semiBold,
          color: colors.text,
          textAlign: 'center',
        }}
      >
        {title}
      </Text>

      {description && (
        <Text
          style={{
            fontSize: 14,
            fontFamily: fonts.regular,
            color: colors.textSecondary,
            textAlign: 'center',
            lineHeight: 22,
          }}
        >
          {description}
        </Text>
      )}

      {actionLabel && onAction && (
        <View style={{ marginTop: 8 }}>
          <Button
            label={actionLabel}
            onPress={onAction}
            variant="primary"
            gradient
          />
        </View>
      )}
    </View>
  );
};
