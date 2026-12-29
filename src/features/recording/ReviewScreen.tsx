import { Asset, requestPermissionsAsync } from 'expo-media-library';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Alert, BackHandler, Platform, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/Button';
import { colors, radius, space, type } from '../../theme';
import type { Take } from './RecordScreen';
import { formatTime } from './scroll';

type Props = { title: string; take: Take; onRetake: () => void; onDone: () => void };

export function ReviewScreen({ title, take, onRetake, onDone }: Props) {
  const [state, setState] = useState<'unsaved' | 'saving' | 'saved'>('unsaved');
  const [error, setError] = useState('');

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
      <View style={styles.banner}>
        <Text style={styles.bannerTime}>{formatTime(take.seconds)}</Text>
      </View>
      <View style={styles.sheet}>
        <View style={styles.status}>
          <Text style={styles.statusText}>
            {state === 'saved' ? '✓ Saved to your gallery' : '✓ Take finished'}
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
        <Text style={type.body}>
          {state === 'saved'
            ? 'Open your gallery to watch it.'
            : 'Save it to your gallery to watch and keep it.'}
        </Text>
        {take.note !== '' && <Text style={type.body}>{take.note}</Text>}
        {error !== '' && <Text style={styles.error}>{error}</Text>}
        <View style={styles.actions}>
          {state === 'saved' ? (
            <Button label="Back to scripts" onPress={onDone} />
          ) : (
            <Button
              label={state === 'saving' ? 'Saving' : 'Save to gallery'}
              disabled={state === 'saving'}
              onPress={save}
            />
          )}
          <Button
            label="Record again"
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
  screen: { flex: 1, backgroundColor: colors.primaryText },
  banner: {
    height: '28%',
    paddingTop: space.top,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerTime: { color: colors.white, fontSize: 56, fontWeight: '700' },
  sheet: {
    flex: 1,
    gap: 16,
    paddingTop: 24,
    paddingHorizontal: space.page,
    paddingBottom: space.bottom,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    backgroundColor: colors.white,
  },
  status: { flexDirection: 'row' },
  statusText: { color: colors.primaryText, fontSize: 16, fontWeight: '600' },
  tiles: { flexDirection: 'row', gap: 12 },
  tile: { flex: 1, padding: 14, gap: 4, borderRadius: radius.small },
  error: { color: colors.danger, fontSize: 16 },
  actions: { flex: 1, justifyContent: 'flex-end', gap: 12 },
});
