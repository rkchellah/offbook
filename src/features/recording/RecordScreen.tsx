import { CameraView, useCameraPermissions, useMicrophonePermissions } from 'expo-camera';
import { useKeepAwake } from 'expo-keep-awake';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  AppState,
  BackHandler,
  Linking,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Button, type IconName } from '../../components/Button';
import { colors, fonts, radius, space, type } from '../../theme';
import {
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
  type ReadingSettings,
  type Script,
} from '../scripts/scriptStore';
import { countWords } from '../scripts/scriptText';
import {
  changeFontSize,
  changePace,
  formatTime,
  readingSeconds,
  scriptPosition,
  scriptTop,
} from './scroll';
import { ScrollingScript } from './ScrollingScript';
import { TestPlayback } from './TestPlayback';

export type Take = { uri: string; seconds: number; bytes: number; note: string };

const TEST_SECONDS = 10;
const SCRIPT_TOP = space.top - 8;
const BAR_HEIGHT = 76;
const CONTROLS_TOP = 16;
const CONTROLS_BOTTOM = space.bottom + 12;
/** Height of the bottom controls with the settings closed, as they are while recording. */
const CONTROLS_HEIGHT = CONTROLS_TOP + BAR_HEIGHT + CONTROLS_BOTTOM;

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
  const [adjusting, setAdjusting] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testUri, setTestUri] = useState<string | null>(null);
  const [retest, setRetest] = useState(false);

  const [screenHeight, setScreenHeight] = useState(0);
  const [scriptHeight, setScriptHeight] = useState(0);
  const [controlsHeight, setControlsHeight] = useState(CONTROLS_HEIGHT);
  const free = screenHeight - SCRIPT_TOP - scriptHeight;
  const travel = Math.max(0, free - CONTROLS_HEIGHT);
  const room = Math.max(0, free - controlsHeight);

  // The drag handler is created once, so it reads current values from here.
  const latest = useRef({ stage, settings, travel, room });
  latest.current = { stage, settings, travel, room };
  const top = useRef(new Animated.Value(0)).current;
  const dragStart = useRef(0);

  useEffect(() => {
    top.setValue(scriptTop(settings.position, travel, room));
  }, [settings.position, travel, room, top]);

  const drag = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponderCapture: (_, move) =>
        latest.current.stage === 'ready' && Math.abs(move.dy) > 4,
      onPanResponderGrant: () => {
        const now = latest.current;
        dragStart.current = scriptTop(now.settings.position, now.travel, now.room);
      },
      onPanResponderMove: (_, move) => {
        top.setValue(scriptTop(1, dragStart.current + move.dy, latest.current.room));
      },
      onPanResponderRelease: (_, move) => moveTo(dragStart.current + move.dy),
      onPanResponderTerminate: (_, move) => moveTo(dragStart.current + move.dy),
    }),
  ).current;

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

  function moveTo(target: number) {
    const now = latest.current;
    const end = scriptTop(1, target, now.room);
    top.setValue(end);
    change({ ...now.settings, position: scriptPosition(end, now.travel) });
  }

  function start(test: boolean) {
    setAdjusting(false);
    setMessage('');
    setTesting(test);
    setCount(3);
    setStage('countdown');
  }

  function closeTest() {
    setTestUri(null);
    setTesting(false);
  }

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
      const video = await cameraRef.current?.recordAsync(
        testing ? { maxDuration: TEST_SECONDS } : undefined,
      );
      if (!video) throw new Error('The camera returned no video.');
      if (testing) {
        setScrolling(false);
        setAttempt((n) => n + 1);
        setCameraReady(false); // The camera closes while the test plays.
        setStage('ready');
        setTestUri(video.uri);
        return;
      }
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
          Offbook needs both to record you reading. Your videos stay on this phone.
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

  if (testUri) {
    return (
      <TestPlayback
        uri={testUri}
        onBack={closeTest}
        onAgain={() => {
          setTestUri(null);
          setRetest(true);
        }}
      />
    );
  }

  const length = formatTime(readingSeconds(countWords(script.body), settings.pace));

  return (
    <View style={styles.screen} onLayout={(event) => setScreenHeight(event.nativeEvent.layout.height)}>
      <StatusBar style="light" />
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing="front"
        mode="video"
        videoQuality="1080p"
        onCameraReady={() => {
          setCameraReady(true);
          if (retest) {
            setRetest(false);
            start(true);
          }
        }}
        onMountError={(event) => setMessage(`Camera failed: ${event.message}`)}
        onRecordingProgress={(event) => {
          // Reported about twice a second.
          progress.current = { seconds: event.duration, bytes: event.fileSize };
          setSeconds(event.duration);
        }}
      />

      <Animated.View
        style={[styles.script, { transform: [{ translateY: top }] }]}
        onLayout={(event) => setScriptHeight(event.nativeEvent.layout.height)}
        {...drag.panHandlers}
      >
        <Pressable
          style={styles.scriptBox}
          onPress={() => {
            if (stage === 'recording') setScrolling((on) => !on);
          }}
          accessibilityRole="button"
          accessibilityLabel={
            stage !== 'recording' ? 'Script' : scrolling ? 'Pause script' : 'Resume script'
          }
          accessibilityActions={
            stage === 'ready'
              ? [
                  { name: 'up', label: 'Move script up' },
                  { name: 'down', label: 'Move script down' },
                ]
              : []
          }
          onAccessibilityAction={(event) => {
            const step = event.nativeEvent.actionName === 'up' ? -60 : 60;
            moveTo(scriptTop(settings.position, travel, room) + step);
          }}
        >
          <ScrollingScript
            key={attempt}
            text={script.body}
            pace={settings.pace}
            fontSize={settings.fontSize}
            running={scrolling}
          />
        </Pressable>
        {/* Always takes up space, so the script does not move when recording starts. */}
        <Text style={styles.hint}>
          {stage === 'ready' && `Drag to move. Takes ${length}.`}
          {stage === 'recording' && !scrolling && 'Script paused. Tap it to continue.'}
        </Text>
      </Animated.View>

      <View
        style={styles.controls}
        onLayout={(event) => setControlsHeight(event.nativeEvent.layout.height)}
      >
        {message !== '' && <Text style={styles.message}>{message}</Text>}
        {stage === 'ready' && adjusting && (
          <View style={styles.settings}>
            <Stepper
              name="Words a minute"
              value={settings.pace}
              onStep={(by) => change({ ...settings, pace: changePace(settings.pace, by) })}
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
            {stage === 'ready' && (
              <>
                <Control label="Close" icon="x" onPress={onClose} />
                <Control label="Adjust" icon="sliders" onPress={() => setAdjusting((on) => !on)} />
              </>
            )}
            {stage === 'countdown' && (
              <Control label="Cancel" icon="x" onPress={() => setStage('ready')} />
            )}
            {stage === 'recording' && (
              <>
                <Control
                  label="Slower"
                  icon="minus"
                  onPress={() => change({ ...settings, pace: changePace(settings.pace, -1) })}
                />
                <Control
                  label="Faster"
                  icon="plus"
                  onPress={() => change({ ...settings, pace: changePace(settings.pace, 1) })}
                />
              </>
            )}
          </View>
          <Pressable
            style={[styles.shutter, !cameraReady && styles.faded]}
            disabled={stage === 'countdown' || !cameraReady}
            onPress={() => {
              if (stage === 'recording') return cameraRef.current?.stopRecording();
              start(false);
            }}
            accessibilityRole="button"
            accessibilityLabel={stage === 'recording' ? 'Stop recording' : 'Start recording'}
          >
            {stage === 'countdown' ? (
              <Text style={styles.count}>{count}</Text>
            ) : (
              <View style={stage === 'recording' ? styles.stop : styles.start} />
            )}
          </Pressable>
          <View style={[styles.side, styles.right]}>
            {stage === 'ready' && (
              <Control label="Test" icon="eye" disabled={!cameraReady} onPress={() => start(true)} />
            )}
            {stage === 'countdown' && testing && <Text style={styles.time}>Test</Text>}
            {stage === 'recording' && (
              <View>
                <Text style={styles.time}>{formatTime(seconds)}</Text>
                <Text style={styles.controlName}>
                  {testing ? `Test, ${TEST_SECONDS} sec` : `${settings.pace} a min`}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

type ControlProps = { label: string; icon: IconName; disabled?: boolean; onPress: () => void };

function Control({ label, icon, disabled, onPress }: ControlProps) {
  return (
    <View style={styles.control}>
      <Button label={label} icon={icon} iconOnly kind="camera" disabled={disabled} onPress={onPress} />
      <Text style={styles.controlName} importantForAccessibility="no">{label}</Text>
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
  script: { marginTop: SCRIPT_TOP, marginHorizontal: 28 },
  scriptBox: { padding: 12, borderRadius: radius.button, backgroundColor: colors.overlay },
  hint: {
    height: 26,
    paddingTop: 6,
    textAlign: 'center',
    color: colors.white,
    fontSize: 14,
    fontFamily: fonts.regular,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowRadius: 4,
  },
  count: { color: colors.white, fontSize: 36, fontFamily: fonts.bold },
  controls: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    gap: 20,
    paddingTop: CONTROLS_TOP,
    paddingHorizontal: space.page,
    paddingBottom: CONTROLS_BOTTOM,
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
  bar: {
    height: BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  side: { flex: 1, flexDirection: 'row', gap: 12 },
  right: { justifyContent: 'flex-end' },
  control: { alignItems: 'center', gap: 4 },
  controlName: { color: colors.white, fontSize: 14, fontFamily: fonts.regular, textAlign: 'center' },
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
  time: { color: colors.white, fontSize: 18, fontFamily: fonts.bold, textAlign: 'center' },
});
