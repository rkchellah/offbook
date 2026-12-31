import { useRef, useState } from 'react';
import { PanResponder, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, MAX_CONTROL_TEXT } from '../../theme';
import { valueAt, type Range } from './scroll';

const THUMB = 34;
const INSET = 3;

type Props = { name: string; value: number; range: Range; onChange: (value: number) => void };

export function Slider({ name, value, range, onChange }: Props) {
  const [width, setWidth] = useState(0);
  const travel = Math.max(1, width - THUMB - INSET * 2);
  const { min, max, step } = range;

  // The touch handler is created once, so it reads current values from here.
  const latest = useRef({ value, range, travel, onChange });
  latest.current = { value, range, travel, onChange };
  const start = useRef(0);

  function moveTo(x: number) {
    const now = latest.current;
    const next = valueAt((x - INSET - THUMB / 2) / now.travel, now.range);
    if (next !== now.value) now.onChange(next);
  }

  const touch = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (event) => {
        start.current = event.nativeEvent.locationX;
        moveTo(start.current);
      },
      onPanResponderMove: (_, move) => moveTo(start.current + move.dx),
    }),
  ).current;

  return (
    <View>
      <View style={styles.labels} importantForAccessibility="no-hide-descendants">
        <Text style={styles.name} maxFontSizeMultiplier={MAX_CONTROL_TEXT}>{name}</Text>
        <Text style={styles.value} maxFontSizeMultiplier={MAX_CONTROL_TEXT}>{value}</Text>
      </View>
      <View
        style={styles.touch}
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={name}
        accessibilityValue={{ min, max, now: value }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(event) => {
          const by = event.nativeEvent.actionName === 'increment' ? step : -step;
          onChange(Math.min(max, Math.max(min, value + by)));
        }}
        {...touch.panHandlers}
      >
        {/* Touches are measured from the outer view, so its parts must not take them. */}
        <View style={styles.track} pointerEvents="none">
          <View style={[styles.thumb, { left: INSET + ((value - min) / (max - min)) * travel }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  labels: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  name: { flexShrink: 1, color: colors.white, fontSize: 14, fontFamily: fonts.regular },
  value: {
    color: colors.white,
    fontSize: 14,
    fontVariant: ['tabular-nums'],
    fontFamily: fonts.bold,
  },
  touch: { height: 48, justifyContent: 'center' },
  track: { height: 34, borderRadius: 9, backgroundColor: colors.track },
  thumb: {
    position: 'absolute',
    top: INSET,
    width: THUMB,
    height: 28,
    borderRadius: 7,
    backgroundColor: colors.white,
  },
});
