import { StatusBar } from 'react-native';

// Values read from the Plant Care template the owner chose (docs/DESIGN.md).
export const colors = {
  primary: '#61AF2B',
  primaryTint: '#EEF7E8',
  /** Darker than the template's green so that small text stays readable. */
  primaryText: '#3E7A14',
  text: '#333333',
  muted: '#6B6B6B',
  line: '#EEEEEE',
  surface: '#F8F8F8',
  chip: '#F0F3F6',
  white: '#FFFFFF',
  danger: '#B3261E',
  blueTint: '#E5EAFA',
  orangeTint: '#FDF1E0',
  overlay: 'rgba(0,0,0,0.5)',
};

export const radius = { small: 8, button: 10, sheet: 24 };

export const space = {
  page: 20,
  top: (StatusBar.currentHeight ?? 24) + 12,
  bottom: 48,
};

// DM Sans, loaded in App.tsx. Each weight is its own font, so do not set fontWeight.
export const fonts = {
  regular: 'DMSans_400Regular',
  semiBold: 'DMSans_600SemiBold',
  bold: 'DMSans_700Bold',
} as const;

export const type = {
  hero: { fontSize: 30, fontFamily: fonts.bold, color: colors.text },
  title: { fontSize: 24, fontFamily: fonts.bold, color: colors.text },
  section: { fontSize: 18, fontFamily: fonts.semiBold, color: colors.text },
  row: { fontSize: 16, fontFamily: fonts.bold, color: colors.text },
  body: { fontSize: 16, fontFamily: fonts.regular, color: colors.text },
  small: { fontSize: 14, fontFamily: fonts.regular, color: colors.muted },
} as const;
