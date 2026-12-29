import Feather from '@expo/vector-icons/Feather';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { colors, fonts, radius } from '../theme';

export type IconName = ComponentProps<typeof Feather>['name'];

type Props = {
  /** Read aloud by screen readers, and shown unless iconOnly is set. */
  label: string;
  icon?: IconName;
  iconOnly?: boolean;
  onPress: () => void;
  kind?: 'primary' | 'secondary' | 'plain' | 'danger' | 'camera';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  icon,
  iconOnly = false,
  onPress,
  kind = 'primary',
  disabled = false,
  style,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.base,
        styles[kind],
        iconOnly && styles.iconOnly,
        (pressed || disabled) && styles.faded,
        style,
      ]}
    >
      {icon && <Feather name={icon} size={20} color={labels[kind].color} />}
      {!iconOnly && <Text style={[styles.label, labels[kind]]}>{label}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    minWidth: 48,
    paddingHorizontal: 16,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.small,
  },
  primary: { minHeight: 56, borderRadius: radius.button, backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.primaryTint },
  plain: { paddingHorizontal: 8 },
  danger: { paddingHorizontal: 8 },
  camera: { borderRadius: 24, backgroundColor: colors.overlay },
  iconOnly: { paddingHorizontal: 0 },
  faded: { opacity: 0.5 },
  label: { fontSize: 16, fontFamily: fonts.bold },
});

const labels = StyleSheet.create({
  primary: { color: colors.white },
  secondary: { color: colors.primaryText },
  plain: { color: colors.primaryText },
  danger: { color: colors.danger },
  camera: { color: colors.white },
});
