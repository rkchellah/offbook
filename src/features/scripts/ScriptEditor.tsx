import { useEffect, useState } from 'react';
import {
  Alert,
  BackHandler,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Button } from '../../components/Button';
import { colors, radius, space, type } from '../../theme';
import { deleteScript, saveScript, type Script } from './scriptStore';
import { countWords, readingTime, titleFor } from './scriptText';

type Props = { script: Script | null; onClose: () => void; onRecord: (script: Script) => void };

export function ScriptEditor({ script, onClose, onRecord }: Props) {
  const [title, setTitle] = useState(script?.title ?? '');
  const [body, setBody] = useState(script?.body ?? '');
  const [busy, setBusy] = useState(false);
  const changed = title !== (script?.title ?? '') || body !== (script?.body ?? '');
  const empty = !body.trim();

  function close() {
    if (busy) return;
    if (!changed) return onClose();
    Alert.alert('Leave without saving?', 'Your changes to this script will be lost.', [
      { text: 'Keep editing', style: 'cancel' },
      { text: 'Leave', style: 'destructive', onPress: onClose },
    ]);
  }

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      close();
      return true;
    });
    return () => subscription.remove();
  });

  async function save(next: (saved: Script) => void) {
    setBusy(true);
    try {
      next(script && !changed ? script : await saveScript(script?.id ?? null, titleFor(title, body), body));
    } catch {
      setBusy(false);
      Alert.alert('Script not saved', 'Your text is still here. Try again.');
    }
  }

  function remove(id: number) {
    Alert.alert('Delete this script?', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteScript(id).then(onClose, () =>
            Alert.alert('Script not deleted', 'Try again.'),
          );
        },
      },
    ]);
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior="padding">
      <View style={styles.header}>
        <Button label="Back" icon="arrow-left" kind="plain" onPress={close} />
        <Button label="Save" kind="plain" disabled={empty || busy} onPress={() => save(onClose)} />
      </View>
      <TextInput
        style={[type.title, styles.title]}
        value={title}
        onChangeText={setTitle}
        placeholder="Title"
        placeholderTextColor={colors.muted}
        accessibilityLabel="Script title"
      />
      <TextInput
        style={[type.body, styles.body]}
        value={body}
        onChangeText={setBody}
        multiline
        placeholder="Paste your script here"
        placeholderTextColor={colors.muted}
        accessibilityLabel="Script text"
      />
      <View style={styles.meta}>
        <Text style={type.small}>{countWords(body)} words</Text>
        <Text style={type.small}>{readingTime(body)}</Text>
      </View>
      <Button label="Save and record" icon="video" disabled={empty || busy} onPress={() => save(onRecord)} />
      {script && (
        <Button label="Delete script" icon="trash-2" kind="danger" disabled={busy} onPress={() => remove(script.id)} />
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
    paddingTop: space.top,
    paddingHorizontal: space.page,
    paddingBottom: space.bottom,
    gap: 12,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: -8 },
  title: { paddingVertical: 8, paddingHorizontal: 0 },
  body: {
    flex: 1,
    padding: 16,
    borderRadius: radius.button,
    backgroundColor: colors.surface,
    lineHeight: 24,
    textAlignVertical: 'top',
  },
  meta: { flexDirection: 'row', justifyContent: 'space-between' },
});
