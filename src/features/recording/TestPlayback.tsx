import { StatusBar } from 'expo-status-bar';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect } from 'react';
import { BackHandler, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/Button';
import { colors, fonts, space } from '../../theme';

type Props = { uri: string; onAgain: () => void; onBack: () => void };

/** Plays a short test clip so the owner can see whether the reading shows. */
export function TestPlayback({ uri, onAgain, onBack }: Props) {
  const player = useVideoPlayer(uri, (created) => {
    created.loop = true;
    created.play();
  });

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack();
      return true;
    });
    return () => subscription.remove();
  }, [onBack]);

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <View style={styles.videoBox}>
        <VideoView player={player} style={styles.video} contentFit="contain" nativeControls={false} />
      </View>
      <Text style={styles.title}>Watch your eyes</Text>
      <Text style={styles.text}>
        If it looks like you are reading, move the script closer to the camera or hold the phone
        further away. This test is not saved to your gallery.
      </Text>
      <View style={styles.actions}>
        <Button label="Test again" icon="refresh-ccw" kind="secondary" style={styles.action} onPress={onAgain} />
        <Button label="Done" icon="check" style={[styles.action, styles.done]} onPress={onBack} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    gap: 12,
    paddingTop: space.top,
    paddingHorizontal: space.page,
    paddingBottom: space.bottom + 12,
    backgroundColor: '#111',
  },
  videoBox: { flex: 1, overflow: 'hidden' },
  video: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  title: { color: colors.white, fontSize: 18, fontFamily: fonts.semiBold },
  text: { color: colors.white, fontSize: 16, lineHeight: 22, fontFamily: fonts.regular },
  actions: { flexDirection: 'row', gap: 12, marginTop: 4 },
  action: { flex: 1 },
  done: { minHeight: 48 },
});
