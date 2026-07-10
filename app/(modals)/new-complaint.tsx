import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
  Alert,
  Image,
  KeyboardAvoidingView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { Input } from '@components/ui/Input';
import { Button } from '@components/ui/Button';
import { Card } from '@components/ui/Card';
import Toast from 'react-native-toast-message';

const CATEGORIES = [
  { id: 'water_leakage', icon: 'water',      color: '#3b82f6', labelKey: 'complaints.waterLeakage' },
  { id: 'garbage',       icon: 'trash',       color: '#22c55e', labelKey: 'complaints.garbage'      },
  { id: 'road_damage',   icon: 'car',         color: '#f59e0b', labelKey: 'complaints.roadDamage'   },
  { id: 'street_light',  icon: 'bulb',        color: '#fbbf24', labelKey: 'complaints.streetLight'  },
  { id: 'drainage',      icon: 'git-network', color: '#8b5cf6', labelKey: 'complaints.drainage'     },
  { id: 'electricity',   icon: 'flash',       color: '#f97316', labelKey: 'complaints.electricity'  },
];

const schema = z.object({
  category:    z.string().min(1, 'Select category'),
  description: z.string().min(10, 'Min 10 characters').max(500),
  location:    z.string().optional(),
});

type Form = z.infer<typeof schema>;

export default function NewComplaintScreen() {
  const { t } = useTranslation();
  const { colors, gradients, fonts, radius, shadow, isDark } = useTheme();
  const { category: preCategory } = useLocalSearchParams<{ category?: string }>();

  const [photos, setPhotos] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { category: preCategory ?? '', description: '', location: '' },
  });

  const selectedCategory = watch('category');

  const pickPhoto = async () => {
    if (photos.length >= 3) {
      Alert.alert('Maximum 3 photos allowed');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!result.canceled && result.assets[0]) {
      setPhotos((prev) => [...prev, result.assets[0].uri]);
    }
  };

  const onSubmit = async (data: Form) => {
    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 1500));
      Toast.show({
        type: 'success',
        text1: 'Complaint Filed!',
        text2: 'CMP-2026-' + Math.floor(Math.random() * 9000 + 1000),
      });
      router.back();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#0a0f1a', '#0d1520'] : ['#dc2626', '#ef4444']}
        style={{ padding: 20, paddingBottom: 20, flexDirection: 'row', alignItems: 'center', gap: 12 }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={{ fontSize: 20, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
          {t('complaints.newComplaint')}
        </Text>
      </LinearGradient>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Category selector */}
        <Card variant="elevated" style={{ gap: 12 }}>
          <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: colors.text }}>
            {t('complaints.category')} *
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => setValue('category', cat.id)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: radius.full,
                    backgroundColor: isSelected ? `${cat.color}20` : colors.surface,
                    borderWidth: 1.5,
                    borderColor: isSelected ? cat.color : colors.border,
                  }}
                >
                  <Ionicons name={cat.icon as any} size={14} color={isSelected ? cat.color : colors.textTertiary} />
                  <Text style={{
                    fontSize: 12,
                    fontFamily: fonts.medium,
                    color: isSelected ? cat.color : colors.textSecondary,
                  }}>
                    {t(cat.labelKey)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          {errors.category && (
            <Text style={{ fontSize: 12, color: colors.error, fontFamily: fonts.regular }}>
              {errors.category.message}
            </Text>
          )}
        </Card>

        {/* Description */}
        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label={t('complaints.description')}
              placeholder="समस्येचे तपशीलवार वर्णन करा..."
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              style={{ height: 120, paddingTop: 12 } as any}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.description?.message}
              required
            />
          )}
        />

        {/* Location */}
        <Controller
          control={control}
          name="location"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label={t('complaints.location')}
              placeholder="वार्ड / रस्त्याचे नाव..."
              leftIcon="location-outline"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
            />
          )}
        />

        {/* Photo upload */}
        <Card variant="elevated" style={{ gap: 12 }}>
          <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: colors.text }}>
            {t('complaints.addPhoto')}
          </Text>

          <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
            {photos.map((uri, idx) => (
              <View key={idx} style={{ position: 'relative' }}>
                <Image
                  source={{ uri }}
                  style={{ width: 88, height: 88, borderRadius: radius.lg }}
                />
                <TouchableOpacity
                  onPress={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                  style={{
                    position: 'absolute',
                    top: -6,
                    right: -6,
                    width: 22,
                    height: 22,
                    borderRadius: 11,
                    backgroundColor: colors.error,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="close" size={12} color="#fff" />
                </TouchableOpacity>
              </View>
            ))}

            {photos.length < 3 && (
              <TouchableOpacity
                onPress={pickPhoto}
                style={{
                  width: 88,
                  height: 88,
                  borderRadius: radius.lg,
                  backgroundColor: colors.inputBg,
                  borderWidth: 1.5,
                  borderColor: colors.border,
                  borderStyle: 'dashed',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                }}
              >
                <Ionicons name="camera-outline" size={24} color={colors.iconMuted} />
                <Text style={{ fontSize: 10, color: colors.textTertiary, fontFamily: fonts.regular }}>
                  Add Photo
                </Text>
              </TouchableOpacity>
            )}
          </View>
          <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular }}>
            Max 3 photos • JPG/PNG
          </Text>
        </Card>

        <Button
          label={isSubmitting ? t('common.loading') : t('complaints.submit')}
          variant="danger"
          size="xl"
          fullWidth
          isLoading={isSubmitting}
          onPress={handleSubmit(onSubmit)}
          leftIcon={<Ionicons name="alert-circle" size={20} color="#fff" />}
        />
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
