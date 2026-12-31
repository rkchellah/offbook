import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, MAX_CONTENT_WIDTH, space } from '../theme';

type Props = { children: ReactNode; style?: StyleProp<ViewStyle> };

/** A light page. Its content fills a phone and stays in a centred column on wider screens. */
export function Screen({ children, style }: Props) {
  return (
    <View style={styles.page}>
      <View style={[styles.column, style]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.page },
  column: {
    flex: 1,
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
    paddingTop: space.top,
    paddingHorizontal: space.page,
  },
});
