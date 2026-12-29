import Feather from '@expo/vector-icons/Feather';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/Button';
import { colors, radius, space, type } from '../../theme';
import { listScripts, type Script } from './scriptStore';
import { readingTime } from './scriptText';

type Props = { onNew: () => void; onOpen: (script: Script) => void };

const TINTS = [colors.primaryTint, colors.blueTint, colors.orangeTint];

export function ScriptsScreen({ onNew, onOpen }: Props) {
  const [scripts, setScripts] = useState<Script[] | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    setFailed(false);
    listScripts().then(setScripts, () => setFailed(true));
  }, []);
  useEffect(load, [load]);

  return (
    <View style={styles.screen}>
      <Text style={type.title} accessibilityRole="header">My Scripts</Text>
      <Button label="Paste a new script" icon="plus" kind="secondary" onPress={onNew} />

      {failed && (
        <View style={styles.empty}>
          <Text style={type.section}>Your scripts could not be loaded</Text>
          <Button label="Try again" kind="secondary" onPress={load} />
        </View>
      )}

      {!failed && scripts?.length === 0 && (
        <View style={styles.empty}>
          <Text style={type.section}>No scripts yet</Text>
          <Text style={[type.small, styles.centered]}>
            Paste your first script, then read it while you record.
          </Text>
        </View>
      )}

      {!failed && scripts !== null && scripts.length > 0 && (
        <FlatList
          data={scripts}
          keyExtractor={(script) => String(script.id)}
          contentContainerStyle={styles.list}
          ListHeaderComponent={<Text style={type.section}>Saved</Text>}
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [styles.row, pressed && styles.pressed]}
              onPress={() => onOpen(item)}
              accessibilityRole="button"
              accessibilityLabel={`${item.title}, ${readingTime(item.body)}`}
            >
              <View style={[styles.tile, { backgroundColor: TINTS[item.id % TINTS.length] }]}>
                <Text style={type.section}>{item.title.charAt(0).toUpperCase()}</Text>
              </View>
              <View style={styles.rowText}>
                <Text style={type.row} numberOfLines={1}>{item.title}</Text>
                <Text style={type.small} numberOfLines={1}>{readingTime(item.body)}</Text>
              </View>
              <Feather name="chevron-right" size={22} color={colors.muted} />
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
    paddingTop: space.top,
    paddingHorizontal: space.page,
    gap: 20,
  },
  list: { paddingBottom: space.bottom },
  row: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  pressed: { opacity: 0.5 },
  tile: {
    width: 48,
    height: 48,
    borderRadius: radius.small,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: { flex: 1, gap: 2 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingBottom: 96 },
  centered: { textAlign: 'center' },
});
