import { CameraView, useCameraPermissions, useMicrophonePermissions } from 'expo-camera';
import { useKeepAwake } from 'expo-keep-awake';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { AppState, BackHandler, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/Button';
import { colors, fonts, radius, space, type } from '../../theme';
import {
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
  type ReadingSettings,
  type Script,
} from '../scripts/scriptStore';
import { changeFontSize, changeSpeed, formatTime } from './scroll';
import { ScrollingScript } from './ScrollingScript';

export type Take = { uri: string; seconds: number; bytes: number; note: string };

type Stage = 'ready' | 'countdown' | 'recording';
type Props = { script: Script; onClose: () => void; onTake: (take: Take) => void };

export function RecordScreen({ script, onClose, onTake }: Props) {
  useKeepAwake(); // The phone would otherwise sleep during a long take.
  const [camera, askCamera] = useCameraPermissions();
  const [microphone, askMicrophone] = useMicrophonePermissions();
  const cameraRef = useRef<CameraView>(null);
  const progress = useRef({ seconds: 0, bytes: 0 });
  const note = useRef('');

  const [stage, setStage] = useState<Stage>('ready');
  const [settings, setSettings] = useState<ReadingSettings>(DEFAULT_SETTINGS);
  const [count, setCount] = useState(3);
  const [cameraReady, setCameraReady] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // The defaults are fine if saved settings cannot be read.
    loadSettings().then(setSettings, () => {});
  }, []);

  useEffect(() => {
    if (stage !== 'countdown') return;
    if (count === 0) {
      void record();
      return;
    }
    const timer = setTimeout(() => setCount(count - 1), 1000);
    return () => clearTimeout(timer);
  }, [stage, count]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') return;
      if (stage === 'countdown') setStage('ready');
      if (stage === 'recording') {
        note.current = `The app left the screen at ${formatTime(progress.current.seconds)}. Check the end of this take.`;
      }
    });
    return () => subscription.remove();
  }, [stage]);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stage === 'ready') onClose();
      if (stage === 'countdown') setStage('ready');
      return true; // Back does nothing while recording, so a take is not lost by accident.
    });
    return () => subscription.remove();
  }, [stage, onClose]);

  function change(next: ReadingSettings) {
    setSettings(next);
    saveSettings(next).catch(() => {});
  }

  async function record() {
    progress.current = { seconds: 0, bytes: 0 };
    note.current = '';
    setSeconds(0);
    setMessage('');
    setStage('recording');
    setScrolling(true);
    try {
      const video = await cameraRef.current?.recordAsync();
      if (!video) throw new Error('The camera returned no video.');
      onTake({ uri: video.uri, note: note.current, ...progress.current });
    } catch (error) {
      setScrolling(false);
      setAttempt((n) => n + 1);
      setStage('ready');
      setMessage(`Recording failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  if (!camera || !microphone) return <View style={styles.screen} />;

  if (!camera.granted || !microphone.granted) {
    const blocked =
      (!camera.granted && !camera.canAskAgain) || (!microphone.granted && !microphone.canAskAgain);
    return (
      <View style={styles.permission}>
        <Text style={type.title}>Camera and microphone</Text>
        <Text style={type.body}>
          Me needs both to record you reading. Your videos stay on this phone.
        </Text>
        <Button
          label={blocked ? 'Open settings' : 'Allow access'}
          onPress={async () => {
            if (blocked) return void Linking.openSettings();
            if (!camera.granted) await askCamera();
            if (!microphone.granted) await askMicrophone();
          }}
        />
        <Button label="Not now" kind="plain" onPress={onClose} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing="front"
        mode="video"
        videoQuality="1080p"
        onCameraReady={() => setCameraReady(true)}
        onMountError={(event) => setMessage(`Camera failed: ${event.message}`)}
        onRecordingProgress={(event) => {
          // Reported about twice a second.
          progress.current = { seconds: event.duration, bytes: event.fileSize };
          setSeconds(event.duration);
        }}
      />

      {/* First on the screen so that the text sits next to the front camera. */}
      <Pressable
        style={styles.script}
        disabled={stage !== 'recording'}
        onPress={() => setScrolling((on) => !on)}
        accessibilityRole="button"
        accessibilityLabel={scrolling ? 'Pause script' : 'Resume script'}
      >
        <ScrollingScript
          key={attempt}
          text={script.body}
          speed={settings.speed}
          fontSize={settings.fontSize}
          running={scrolling}
        />
      </Pressable>
      {stage === 'recording' && !scrolling && (
        <Text style={styles.hint}>Script paused. Tap it to continue.</Text>
      )}

      {stage === 'countdown' && <Text style={styles.count}>{count}</Text>}

      <View style={styles.controls}>
        {message !== '' && <Text style={styles.message}>{message}</Text>}
        {stage === 'ready' && (
          <View style={styles.settings}>
            <Stepper
              name="Speed"
              value={settings.speed}
              onStep={(by) => change({ ...settings, speed: changeSpeed(settings.speed, by) })}
            />
            <Stepper
              name="Text size"
              value={settings.fontSize}
              onStep={(by) => change({ ...settings, fontSize: changeFontSize(settings.fontSize, by) })}
            />
          </View>
        )}
        <View style={styles.bar}>
          <View style={styles.side}>
            {stage === 'ready' && <Button label="Close" icon="x" iconOnly kind="camera" onPress={onClose} />}
            {stage === 'countdown' && (
              <Button label="Cancel" kind="camera" onPress={() => setStage('ready')} />
            )}
          </View>
          <Pressable
            style={[styles.shutter, (stage === 'countdown' || !cameraReady) && styles.faded]}
            disabled={stage === 'countdown' || !cameraReady}
            onPress={() => {
              if (stage === 'recording') return cameraRef.current?.stopRecording();
              setCount(3);
              setStage('countdown');
            }}
            accessibilityRole="button"
            accessibilityLabel={stage === 'recording' ? 'Stop recording' : 'Start recording'}
          >
            <View style={stage === 'recording' ? styles.stop : styles.start} />
          </Pressable>
          <View style={styles.side}>
            {stage === 'recording' && <Text style={styles.time}>{formatTime(seconds)}</Text>}
          </View>
        </View>
      </View>
    </View>
  );
}

type StepperProps = { name: string; value: number; onStep: (by: number) => void };

function Stepper({ name, value, onStep }: StepperProps) {
  return (
    <View style={styles.stepper}>
      <Text style={styles.stepperName}>{name}</Text>
      <View style={styles.stepperRow}>
        <Button label={`${name} down`} icon="minus" iconOnly kind="camera" onPress={() => onStep(-1)} />
        <Text style={styles.stepperValue}>{value}</Text>
        <Button label={`${name} up`} icon="plus" iconOnly kind="camera" onPress={() => onStep(1)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#111' },
  permission: {
    flex: 1,
    justifyContent: 'center',
    gap: 16,
    padding: space.page,
    backgroundColor: colors.white,
  },
  script: {
    marginTop: space.top - 8,
    marginHorizontal: 28,
    padding: 12,
    borderRadius: radius.button,
    backgroundColor: colors.overlay,
  },
  hint: { marginTop: 8, textAlign: 'center', color: colors.white, fontSize: 14, fontFamily: fonts.regular },
  count: {
    position: 'absolute',
    top: '48%',
    width: '100%',
    textAlign: 'center',
    color: colors.white,
    fontSize: 96,
    fontFamily: fonts.bold,
  },
  controls: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    gap: 20,
    paddingTop: 16,
    paddingHorizontal: space.page,
    paddingBottom: space.bottom + 12,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  message: { color: colors.white, fontSize: 16, fontFamily: fonts.regular, textAlign: 'center' },
  settings: { flexDirection: 'row', justifyContent: 'space-between' },
  stepper: { alignItems: 'center', gap: 6 },
  stepperName: { color: colors.white, fontSize: 14, fontFamily: fonts.regular },
  stepperRow: { flexDirection: 'row', alignItems: 'center' },
  stepperValue: {
    minWidth: 44,
    textAlign: 'center',
    color: colors.white,
    fontSize: 16,
    fontFamily: fonts.bold,
  },
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  side: { width: 90, alignItems: 'center' },
  shutter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  faded: { opacity: 0.4 },
  start: { width: 58, height: 58, borderRadius: 29, backgroundColor: colors.white },
  stop: { width: 28, height: 28, borderRadius: 6, backgroundColor: '#E5392F' },
  time: { color: colors.white, fontSize: 18, fontFamily: fonts.bold },
});
