import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, typography } from '../styles/theme';

export default function Button({
  title,
  onPress,
  variant = 'primary', // primary | outline | danger | ghost
  loading = false,
  disabled = false,
  icon,
  style,
}) {
  const isDisabled = disabled || loading;

  const variantStyles = {
    primary: { backgroundColor: colors.primary },
    outline: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.primary },
    danger: { backgroundColor: colors.danger },
    ghost: { backgroundColor: 'transparent' },
  };

  const textColor = {
    primary: colors.textInverse,
    outline: colors.primary,
    danger: colors.textInverse,
    ghost: colors.primary,
  };

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={isDisabled}
      style={[styles.base, variantStyles[variant], isDisabled && { opacity: 0.55 }, style]}
    >
      {loading ? (
        <ActivityIndicator color={textColor[variant]} />
      ) : (
        <View style={styles.content}>
          {icon && <Ionicons name={icon} size={18} color={textColor[variant]} style={{ marginRight: 8 }} />}
          <Text style={[typography.button, { color: textColor[variant] }]}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 14,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flexDirection: 'row', alignItems: 'center' },
});
