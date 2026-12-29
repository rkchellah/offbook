import Feather from '@expo/vector-icons/Feather';
import { useEvent } from 'expo';
import { Asset, requestPermissionsAsync } from 'expo-media-library';
import { StatusBar } from 'expo-status-bar';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { Alert, BackHandler, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/Button';
import { colors, fonts, radius, space, type } from '../../theme';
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
    <View style={styles.screen}>
      <StatusBar style="light" />
      <View style={styles.player}>
        {status === 'error' ? (
          <Text style={styles.playerError}>
            This take could not be played here. You can still save it and try your gallery.
          </Text>
        ) : (
          <View style={styles.videoBox}>
            <VideoView player={player} style={styles.video} contentFit="contain" nativeControls />
          </View>
        )}
      </View>
      <View style={styles.sheet}>
        <ScrollView contentContainerStyle={styles.details}>
          <View style={styles.status}>
            <Feather name="check-circle" size={18} color={colors.primaryText} />
            <Text style={styles.statusText}>
              {state === 'saved' ? 'Saved to your gallery' : 'Take finished'}
            </Text>
          </View>
          <Text style={type.hero} numberOfLines={2}>{title}</Text>
          <View style={styles.tiles}>
            <Tile name="Length" value={formatTime(take.seconds)} tint={colors.primaryTint} />
            <Tile
              name="Size"
              value={`${(take.bytes / 1_000_000).toFixed(1)} MB`}
              tint={colors.blueTint}
            />
          </View>
          {state !== 'saved' && (
            <Text style={type.body}>Watch it above, then save it to keep it.</Text>
          )}
          {take.note !== '' && <Text style={type.body}>{take.note}</Text>}
          {error !== '' && <Text style={styles.error}>{error}</Text>}
        </ScrollView>
        <View style={styles.actions}>
          {state === 'saved' ? (
            <Button label="Back to scripts" onPress={onDone} />
          ) : (
            <Button
              label={state === 'saving' ? 'Saving' : 'Save to gallery'}
              icon="download"
              disabled={state === 'saving'}
              onPress={save}
            />
          )}
          <Button
            label="Record again"
            icon="refresh-ccw"
            kind="secondary"
            disabled={state === 'saving'}
            onPress={() => leave(onRetake)}
          />
        </View>
      </View>
    </View>
  );
}

function Tile({ name, value, tint }: { name: string; value: string; tint: string }) {
  return (
    <View style={[styles.tile, { backgroundColor: tint }]}>
      <Text style={type.small}>{name}</Text>
      <Text style={type.section}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#111' },
  player: { height: '46%', paddingTop: space.top - 12, paddingBottom: 12, justifyContent: 'center' },
  videoBox: { flex: 1, overflow: 'hidden' },
  video: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  playerError: {
    padding: space.page,
    textAlign: 'center',
    color: colors.white,
    fontSize: 16,
    fontFamily: fonts.regular,
  },
  sheet: {
    flex: 1,
    paddingTop: 24,
    paddingHorizontal: space.page,
    paddingBottom: space.bottom,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    backgroundColor: colors.white,
  },
  details: { gap: 12, paddingBottom: 12 },
  status: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  statusText: { color: colors.primaryText, fontSize: 16, fontFamily: fonts.semiBold },
  tiles: { flexDirection: 'row', gap: 12 },
  tile: { flex: 1, padding: 14, gap: 4, borderRadius: radius.small },
  error: { color: colors.danger, fontSize: 16, fontFamily: fonts.regular },
  actions: { gap: 12 },
});
