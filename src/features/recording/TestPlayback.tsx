import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect } from 'react';
import { BackHandler, StyleSheet, Text } from 'react-native';
import { Button } from '../../components/Button';
import { colors, type } from '../../theme';
import { PlaybackLayout } from './PlaybackLayout';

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
    <PlaybackLayout
      video={
        <VideoView player={player} style={styles.video} contentFit="contain" nativeControls={false} />
      }
      details={
        <>
          <Text style={[type.title, styles.title]}>Watch your eyes</Text>
          <Text style={[type.small, styles.text]}>
            If it looks like you are reading, move the script closer to the camera or hold the phone
            further away. This test is not saved to your gallery.
          </Text>
        </>
      }
      actions={
        <>
          <Button label="Test again" kind="quiet" style={styles.action} onPress={onAgain} />
          <Button label="Done" kind="accent" style={styles.action} onPress={onBack} />
        </>
      }
    />
  );
}

const styles = StyleSheet.create({
  video: { flex: 1 },
  title: { fontSize: 20, lineHeight: 27, color: colors.white },
  text: { color: colors.onDarkMuted },
  action: { flex: 1, paddingHorizontal: 8 },
});
