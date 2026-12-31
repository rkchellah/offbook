import { useEffect, useState } from 'react';
import {
  Alert,
  BackHandler,
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Button } from '../../components/Button';
import { colors, MAX_CONTENT_WIDTH, space, type } from '../../theme';
import { deleteScript, saveScript, type Script } from './scriptStore';
import { countWords, readingTime, titleFor } from './scriptText';

type Props = { script: Script | null; onClose: () => void; onRecord: (script: Script) => void };

export function ScriptEditor({ script, onClose, onRecord }: Props) {
  const [title, setTitle] = useState(script?.title ?? '');
  const [body, setBody] = useState(script?.body ?? '');
  const [busy, setBusy] = useState(false);
  const [typing, setTyping] = useState(false);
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

  useEffect(() => {
    const shown = Keyboard.addListener('keyboardDidShow', () => setTyping(true));
    const hidden = Keyboard.addListener('keyboardDidHide', () => setTyping(false));
    return () => {
      shown.remove();
      hidden.remove();
    };
  }, []);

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
      {/* KeyboardAvoidingView replaces its own bottom padding, so the space is set here. */}
      <View style={[styles.column, { paddingBottom: typing ? 12 : space.bottom }]}>
        <View style={styles.header}>
          <Button label="Back" icon="arrow-left" iconOnly kind="plain" onPress={close} />
          <View style={styles.headerEnd}>
            {script && (
              <Button
                label="Delete script"
                icon="trash-2"
                iconOnly
                kind="danger"
                disabled={busy}
                onPress={() => remove(script.id)}
              />
            )}
            <Button label="Save" kind="plain" disabled={empty || busy} onPress={() => save(onClose)} />
          </View>
        </View>
        <TextInput
          style={[type.title, styles.title]}
          value={title}
          onChangeText={setTitle}
          placeholder="Title"
          placeholderTextColor={colors.muted}
          selectionColor={colors.tabMiddle}
          accessibilityLabel="Script title"
        />
        <TextInput
          style={[type.body, styles.body]}
          value={body}
          onChangeText={setBody}
          multiline
          placeholder="Paste your script here"
          placeholderTextColor={colors.muted}
          selectionColor={colors.tabMiddle}
          accessibilityLabel="Script text"
        />
        <View style={styles.footer}>
          <View style={styles.meta}>
            <Text style={[type.row, styles.time]}>{readingTime(body)}</Text>
            <Text style={type.small}>{countWords(body)} words</Text>
          </View>
          <Button
            label={changed ? 'Save and record' : 'Record'}
            icon={changed ? undefined : 'video'}
            disabled={empty || busy}
            onPress={() => save(onRecord)}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.page,
    paddingTop: space.top - 4,
  },
  column: {
    flex: 1,
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: space.page,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: -12 },
  headerEnd: { flexDirection: 'row' },
  title: { marginTop: 8, paddingVertical: 8, paddingHorizontal: 0 },
  body: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 0,
    fontSize: 17,
    lineHeight: 27,
    textAlignVertical: 'top',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: -space.page,
    paddingTop: 16,
    paddingHorizontal: space.page,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  meta: { flex: 1 },
  time: { fontSize: 16 },
});
