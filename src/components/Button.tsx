import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius } from '../theme';

type Props = {
  label: string;
  onPress: () => void;
  kind?: 'primary' | 'secondary' | 'plain' | 'danger' | 'camera';
  disabled?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  onPress,
  kind = 'primary',
  disabled = false,
  accessibilityLabel,
  style,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.base,
        styles[kind],
        (pressed || disabled) && styles.faded,
        style,
      ]}
    >
      <Text style={[styles.label, labels[kind]]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    minWidth: 48,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.small,
  },
  primary: { minHeight: 56, borderRadius: radius.button, backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.primaryTint },
  plain: { paddingHorizontal: 8 },
  danger: { paddingHorizontal: 8 },
  camera: { borderRadius: 24, backgroundColor: colors.overlay },
  faded: { opacity: 0.5 },
  label: { fontSize: 16, fontWeight: '700' },
});

const labels = StyleSheet.create({
  primary: { color: colors.white },
  secondary: { color: colors.primaryText },
  plain: { color: colors.primaryText },
  danger: { color: colors.danger },
  camera: { color: colors.white },
});
