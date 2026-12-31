import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, radius } from '../../theme';

type Props = {
  /** Widest shape allowed, as width divided by height. */
  maxRatio: number;
  onHeight?: (height: number) => void;
  children: ReactNode;
};

/** The rounded picture area. It fills the space it is given without becoming too wide on tablets. */
export function VideoFrame({ maxRatio, onHeight, children }: Props) {
  const [maxWidth, setMaxWidth] = useState<number | undefined>(undefined);
  return (
    <View
      style={styles.area}
      onLayout={(event) => {
        const { height } = event.nativeEvent.layout;
        setMaxWidth(Math.round(height * maxRatio));
        onHeight?.(height);
      }}
    >
      <View style={[styles.frame, { maxWidth }]}>
        {children}
        {/* Android may not clip live video to rounded corners, so they are drawn over it. */}
        <View style={styles.corners} pointerEvents="none" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  area: { flex: 1, alignItems: 'center' },
  frame: { flex: 1, width: '100%', overflow: 'hidden' },
  corners: {
    position: 'absolute',
    top: -radius.frame,
    left: -radius.frame,
    right: -radius.frame,
    bottom: -radius.frame,
    borderWidth: radius.frame,
    borderRadius: radius.frame * 2,
    borderColor: colors.stage,
  },
});
