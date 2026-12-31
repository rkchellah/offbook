import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { colors, fonts } from '../../theme';
import { countWords } from '../scripts/scriptText';
import { endOffset, offsetAfter, remainingMs, scrollSpeed } from './scroll';

type Props = {
  text: string;
  pace: number;
  fontSize: number;
  lineHeight: number;
  /** Lines shown. The last one is dimmed, as it is still to come. */
  lines: number;
  running: boolean;
  /** Called once there has been time to read the last line. */
  onEnd: () => void;
};

/**
 * Scrolls on the native thread so that work in JavaScript does not make the text stutter.
 * Remount with a new key to return to the start.
 */
export function ScrollingScript({ text, pace, fontSize, lineHeight, lines, running, onEnd }: Props) {
  const position = useRef(new Animated.Value(0)).current;
  const offset = useRef(0);
  const [textHeight, setTextHeight] = useState(0);
  const finish = useRef(onEnd);
  finish.current = onEnd;

  useEffect(() => {
    if (!running || textHeight === 0) return;
    const end = endOffset(textHeight, lineHeight);
    const speed = scrollSpeed(textHeight, countWords(text), pace);
    const from = offset.current;
    const started = Date.now();
    const timeLeft = remainingMs(from, end, speed);
    Animated.timing(position, {
      toValue: -end,
      duration: timeLeft,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
    // The scroll stops with the last two lines showing, which still have to be read.
    const timer = setTimeout(() => finish.current(), timeLeft + remainingMs(end, textHeight, speed));
    return () => {
      clearTimeout(timer);
      position.stopAnimation();
      // Worked out from time, because the native position only arrives after the next scroll starts.
      offset.current = offsetAfter(from, end, speed, Date.now() - started);
    };
  }, [running, text, pace, textHeight, lineHeight, position]);

  const bright = lineHeight * (lines - 1);
  const size = { fontSize, lineHeight };
  return (
    <View>
      <View style={[styles.window, { height: bright }]}>
        {/* The script has its own size setting, so Android's font size is not added to it. */}
        <Animated.Text
          style={[styles.text, size, { transform: [{ translateY: position }] }]}
          allowFontScaling={false}
          onLayout={(event) => setTextHeight(event.nativeEvent.layout.height)}
        >
          {text}
        </Animated.Text>
      </View>
      <View
        style={[styles.window, { height: lineHeight }]}
        importantForAccessibility="no-hide-descendants"
      >
        <Animated.Text
          style={[
            styles.text,
            styles.dimmed,
            size,
            { top: -bright, transform: [{ translateY: position }] },
          ]}
          allowFontScaling={false}
        >
          {text}
        </Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  window: { overflow: 'hidden' },
  text: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    color: colors.white,
    letterSpacing: -0.3,
    fontFamily: fonts.semiBold,
  },
  dimmed: { color: colors.dimmed },
});
