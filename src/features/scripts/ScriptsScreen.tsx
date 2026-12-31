import { useCallback, useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/Button';
import { PageStack } from '../../components/PageStack';
import { Screen } from '../../components/Screen';
import { colors, space, type } from '../../theme';
import { listScripts, type Script } from './scriptStore';
import { previewOf, readingTime } from './scriptText';

type Props = {
  onNew: () => void;
  onOpen: (script: Script) => void;
  onRecord: (script: Script) => void;
};

export function ScriptsScreen({ onNew, onOpen, onRecord }: Props) {
  const [scripts, setScripts] = useState<Script[] | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    setFailed(false);
    listScripts().then(setScripts, () => setFailed(true));
  }, []);
  useEffect(load, [load]);

  const latest = scripts?.[0];

  return (
    <Screen style={styles.screen}>
      <View style={styles.header}>
        <Text style={type.hero} accessibilityRole="header">Scripts</Text>
        {latest && <Button label="New" icon="plus" kind="secondary" onPress={onNew} />}
      </View>

      {failed && (
        <View style={styles.failed}>
          <Text style={type.row}>Your scripts could not be loaded</Text>
          <Button label="Try again" kind="secondary" onPress={load} />
        </View>
      )}

      {!failed && scripts?.length === 0 && (
        <PageStack>
          <Text style={[type.title, styles.onInk]}>Paste your first script</Text>
          <Text style={[type.body, styles.onInkMuted]}>
            Read it beside the camera while you record.
          </Text>
          <Button label="New script" icon="plus" kind="accent" style={styles.action} onPress={onNew} />
        </PageStack>
      )}

      {!failed && scripts && latest && (
        <FlatList
          data={scripts.slice(1)}
          keyExtractor={(script) => String(script.id)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          ListHeaderComponent={<Latest script={latest} onOpen={onOpen} onRecord={onRecord} />}
          ItemSeparatorComponent={Separator}
          renderItem={({ item }) => <Row script={item} onOpen={onOpen} />}
        />
      )}
    </Screen>
  );
}

function Latest({ script, onOpen, onRecord }: { script: Script } & Omit<Props, 'onNew'>) {
  const preview = previewOf(script.title, script.body);
  return (
    <View style={styles.latest}>
      <PageStack>
        <Pressable
          style={({ pressed }) => [styles.latestText, pressed && styles.pressed]}
          onPress={() => onOpen(script)}
          accessibilityRole="button"
          accessibilityLabel={`Edit ${script.title}, ${readingTime(script.body)}`}
        >
          <Text style={[type.title, styles.onInk]} numberOfLines={2}>{script.title}</Text>
          {preview !== '' && (
            <Text style={[type.body, styles.onInkMuted]} numberOfLines={3}>{preview}</Text>
          )}
        </Pressable>
        <View style={styles.latestActions}>
          <Text style={[type.small, styles.onInkMuted]}>{readingTime(script.body)}</Text>
          <Button
            label="Record"
            icon="video"
            kind="accent"
            style={styles.record}
            onPress={() => onRecord(script)}
          />
        </View>
      </PageStack>
    </View>
  );
}

function Row({ script, onOpen }: { script: Script; onOpen: (script: Script) => void }) {
  const preview = previewOf(script.title, script.body);
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      onPress={() => onOpen(script)}
      accessibilityRole="button"
      accessibilityLabel={`${script.title}, ${readingTime(script.body)}`}
    >
      <View style={styles.rowTop}>
        <Text style={[type.row, styles.rowTitle]} numberOfLines={1}>{script.title}</Text>
        <Text style={type.small}>{readingTime(script.body)}</Text>
      </View>
      {preview !== '' && <Text style={type.small} numberOfLines={1}>{preview}</Text>}
    </Pressable>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  screen: { gap: 12 },
  header: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  list: { paddingBottom: space.bottom },
  latest: { paddingBottom: 12 },
  latestText: { gap: 8 },
  latestActions: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  record: { minHeight: 48, paddingHorizontal: 18 },
  onInk: { color: colors.white },
  onInkMuted: { color: colors.onInkMuted },
  action: { marginTop: 12 },
  row: { minHeight: 80, justifyContent: 'center', gap: 4, paddingVertical: 16 },
  rowTop: { flexDirection: 'row', alignItems: 'baseline', gap: 16 },
  rowTitle: { flex: 1 },
  separator: { height: 1, backgroundColor: colors.line },
  pressed: { opacity: 0.6 },
  failed: { alignItems: 'flex-start', gap: 16, paddingTop: 24 },
});
