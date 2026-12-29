import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { fonts } from '../../theme';
import { countWords } from '../scripts/scriptText';
import { endOffset, remainingMs, scrollSpeed } from './scroll';

const VISIBLE_LINES = 5;

type Props = { text: string; pace: number; fontSize: number; running: boolean };

/**
 * Scrolls on the native thread so that work in JavaScript does not make the text stutter.
 * Remount with a new key to return to the start.
 */
export function ScrollingScript({ text, pace, fontSize, running }: Props) {
  const lineHeight = Math.round(fontSize * 1.4);
  const position = useRef(new Animated.Value(0)).current;
  const offset = useRef(0);
  const [textHeight, setTextHeight] = useState(0);

  useEffect(() => {
    if (!running || textHeight === 0) return;
    const end = endOffset(textHeight, lineHeight);
    const speed = scrollSpeed(textHeight, countWords(text), pace);
    Animated.timing(position, {
      toValue: -end,
      duration: remainingMs(offset.current, end, speed),
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
    return () => {
      position.stopAnimation((value) => {
        offset.current = -value;
      });
    };
  }, [running, text, pace, textHeight, lineHeight, position]);

  return (
    <View style={[styles.window, { height: lineHeight * VISIBLE_LINES }]}>
      <Animated.Text
        style={[styles.text, { fontSize, lineHeight }, { transform: [{ translateY: position }] }]}
        onLayout={(event) => setTextHeight(event.nativeEvent.layout.height)}
      >
        {text}
      </Animated.Text>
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
    color: '#fff',
    fontFamily: fonts.semiBold,
    textAlign: 'center',
  },
});
