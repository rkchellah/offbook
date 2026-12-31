import Feather from '@expo/vector-icons/Feather';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { colors, fonts, MAX_CONTROL_TEXT, radius } from '../theme';

export type IconName = ComponentProps<typeof Feather>['name'];

type Props = {
  /** Read aloud by screen readers, and shown unless iconOnly is set. */
  label: string;
  icon?: IconName;
  iconOnly?: boolean;
  onPress: () => void;
  /** accent, quiet, and camera are for dark screens; camera has no background. */
  kind?: 'primary' | 'secondary' | 'plain' | 'danger' | 'accent' | 'quiet' | 'camera';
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
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon && <Feather
          name={icon}
          size={20}
          color={iconOnly && kind === 'plain' ? colors.ink : labels[kind].color}
        />}
      {!iconOnly && (
        <Text style={[styles.label, labels[kind]]} maxFontSizeMultiplier={MAX_CONTROL_TEXT}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    minWidth: 48,
    paddingHorizontal: 20,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.button,
  },
  primary: { backgroundColor: colors.ink },
  secondary: { minHeight: 48, borderRadius: 24, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.white },
  plain: { minHeight: 48, paddingHorizontal: 12 },
  danger: { minHeight: 48, paddingHorizontal: 12 },
  accent: { backgroundColor: colors.mint },
  quiet: { backgroundColor: colors.onDarkFill },
  camera: { minHeight: 48, paddingHorizontal: 12 },
  iconOnly: { paddingHorizontal: 0 },
  pressed: { opacity: 0.7 },
  disabled: { opacity: 0.4 },
  label: { flexShrink: 1, textAlign: 'center', fontSize: 16, letterSpacing: -0.1, fontFamily: fonts.semiBold },
});

const labels = StyleSheet.create({
  primary: { color: colors.white },
  secondary: { color: colors.ink },
  plain: { color: colors.greenText },
  danger: { color: colors.danger },
  accent: { color: colors.onMint },
  quiet: { color: colors.white },
  camera: { color: colors.white },
});
