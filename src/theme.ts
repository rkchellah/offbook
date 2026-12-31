import { StatusBar } from 'react-native';

// The approved design is docs/ai_studio_code.html. It is drawn at 276 px wide, so sizes here are about 1.4 times larger.
export const colors = {
  /** Main surface on light screens, and their text colour. */
  ink: '#122520',
  /** The two page tabs behind a card. */
  tabBack: '#7CE3C9',
  tabMiddle: '#3BA486',
  mint: '#C2ECE0',
  onMint: '#10241E',
  /** Dark enough for small text on light screens. */
  greenText: '#216E5E',
  page: '#F6F8F7',
  muted: '#63716D',
  line: '#E1E7E4',
  white: '#FFFFFF',
  danger: '#CF3D3D',
  record: '#E1362C',
  /** Behind takes and the camera. */
  stage: '#050807',
  onInkMuted: '#A7C1B8',
  onDarkMuted: '#8C9C97',
  onDarkFill: '#222C29',
  onDarkDanger: '#FFB4AB',
  onDarkSaved: '#6DE2BE',
  /** Over the live camera picture. */
  panel: 'rgba(18,30,26,0.94)',
  popover: 'rgba(20,31,28,0.98)',
  track: '#0A100E',
  dimmed: 'rgba(255,255,255,0.5)',
};

export const radius = { button: 12, card: 20, panel: 18, frame: 22 };

export const space = {
  page: 20,
  top: (StatusBar.currentHeight ?? 24) + 12,
  /** Clears Android's navigation bar, which is up to 48 high. */
  bottom: 48,
};

/** Content stops growing here, so tablets and unfolded phones do not stretch it. */
export const MAX_CONTENT_WIDTH = 600;

/** Limits Android's font size setting where a control has little room to grow. */
export const MAX_CONTROL_TEXT = 1.3;

// DM Sans, loaded in App.tsx. Each weight is its own font, so do not set fontWeight.
export const fonts = {
  regular: 'DMSans_400Regular',
  semiBold: 'DMSans_600SemiBold',
  bold: 'DMSans_700Bold',
} as const;

export const type = {
  hero: { fontSize: 30, lineHeight: 38, letterSpacing: -0.8, fontFamily: fonts.bold, color: colors.ink },
  title: { fontSize: 23, lineHeight: 30, letterSpacing: -0.4, fontFamily: fonts.bold, color: colors.ink },
  row: { fontSize: 17, lineHeight: 24, letterSpacing: -0.2, fontFamily: fonts.semiBold, color: colors.ink },
  body: { fontSize: 16, lineHeight: 24, fontFamily: fonts.regular, color: colors.ink },
  small: { fontSize: 14, lineHeight: 20, fontFamily: fonts.regular, color: colors.muted },
} as const;
