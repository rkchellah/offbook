import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, radius } from '../theme';

/** The app icon as a surface: an ink page with two more showing behind its top edge. */
export function PageStack({ children }: { children: ReactNode }) {
  return (
    <View style={styles.stack}>
      <View style={[styles.tab, styles.back]} />
      <View style={[styles.tab, styles.middle]} />
      <View style={styles.front}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { paddingTop: 14 },
  tab: {
    position: 'absolute',
    height: 40,
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
  },
  back: { top: 0, left: 26, right: 26, backgroundColor: colors.tabBack },
  middle: { top: 7, left: 13, right: 13, backgroundColor: colors.tabMiddle },
  front: { padding: 22, gap: 8, borderRadius: radius.card, backgroundColor: colors.ink },
});
