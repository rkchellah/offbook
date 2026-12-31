import { useEvent } from 'expo';
import { Asset, requestPermissionsAsync } from 'expo-media-library';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { Alert, BackHandler, Platform, StyleSheet, Text } from 'react-native';
import { Button } from '../../components/Button';
import { colors, type } from '../../theme';
import { PlaybackLayout } from './PlaybackLayout';
import type { Take } from './RecordScreen';
import { formatTime } from './scroll';

type Props = { title: string; take: Take; onRetake: () => void; onDone: () => void };

export function ReviewScreen({ title, take, onRetake, onDone }: Props) {
  const [state, setState] = useState<'unsaved' | 'saving' | 'saved'>('unsaved');
  const [error, setError] = useState('');
  const player = useVideoPlayer(take.uri);
  const { status } = useEvent(player, 'statusChange', { status: player.status });

  function leave(next: () => void) {
    if (state === 'saving') return;
    if (state === 'saved') return next();
    Alert.alert('Discard this take?', 'It has not been saved to your gallery.', [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: next },
    ]);
  }

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      leave(onDone);
      return true;
    });
    return () => subscription.remove();
  });

  async function save() {
    player.pause();
    setState('saving');
    setError('');
    try {
      // Android 11 and newer let an app add its own video without a permission.
      if (Number(Platform.Version) < 30) {
        const permission = await requestPermissionsAsync(true);
        if (!permission.granted) throw new Error('Storage permission was not granted.');
      }
      await Asset.create(take.uri);
      setState('saved');
    } catch (reason) {
      setState('unsaved');
      setError(`Not saved: ${reason instanceof Error ? reason.message : String(reason)}`);
    }
  }

  return (
    <PlaybackLayout
      video={
        status === 'error' ? (
          <Text style={[type.body, styles.playerError]}>
            This take could not be played here. You can still save it and try your gallery.
          </Text>
        ) : (
          <VideoView player={player} style={styles.video} contentFit="contain" nativeControls />
        )
      }
      details={
        <>
          <Text style={[type.title, styles.title]} numberOfLines={1}>{title}</Text>
          <Text style={[type.small, styles.muted]}>
            {formatTime(take.seconds)} long, {(take.bytes / 1_000_000).toFixed(1)} MB.{' '}
            {state === 'saved' ? (
              <Text style={styles.saved}>Saved to your gallery.</Text>
            ) : (
              'Not saved yet.'
            )}
          </Text>
          {take.note !== '' && <Text style={[type.small, styles.white]}>{take.note}</Text>}
          {error !== '' && <Text style={[type.small, styles.error]}>{error}</Text>}
        </>
      }
      actions={
        <>
          <Button
            label="Record again"
            kind="quiet"
            style={styles.action}
            disabled={state === 'saving'}
            onPress={() => leave(onRetake)}
          />
          {state === 'saved' ? (
            <Button label="Done" kind="accent" style={styles.action} onPress={onDone} />
          ) : (
            <Button
              label={state === 'saving' ? 'Saving' : 'Save'}
              kind="accent"
              style={styles.action}
              disabled={state === 'saving'}
              onPress={save}
            />
          )}
        </>
      }
    />
  );
}

const styles = StyleSheet.create({
  video: { flex: 1 },
  playerError: {
    flex: 1,
    padding: 24,
    textAlign: 'center',
    textAlignVertical: 'center',
    color: colors.white,
  },
  title: { fontSize: 20, lineHeight: 27, color: colors.white },
  white: { color: colors.white },
  muted: { color: colors.onDarkMuted },
  saved: { color: colors.onDarkSaved },
  error: { color: colors.onDarkDanger },
  action: { flex: 1, paddingHorizontal: 8 },
});
