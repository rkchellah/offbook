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
import { Button } from '../../components/Button';
import { Screen } from '../../components/Screen';
import {
  colors,
  fonts,
  MAX_CONTENT_WIDTH,
  MAX_CONTROL_TEXT,
  radius,
  space,
  type,
} from '../../theme';
import {
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
  type ReadingSettings,
  type Script,
} from '../scripts/scriptStore';
import { countWords } from '../scripts/scriptText';
import {
  changePace,
  clampTop,
  FONT_SIZE_STEP,
  formatTime,
  MAX_FONT_SIZE,
  MAX_PACE,
  MIN_FONT_SIZE,
  MIN_PACE,
  PACE_STEP,
  popoverTop,
  readingHeight,
  readingSeconds,
  scriptPosition,
  scriptTop,
  visibleLines,
} from './scroll';
import { ScrollingScript } from './ScrollingScript';
import { Slider } from './Slider';
import { TestPlayback } from './TestPlayback';
import { VideoFrame } from './VideoFrame';

export type Take = { uri: string; seconds: number; bytes: number; note: string };

const TEST_SECONDS = 10;
/** Space between the script and the edges of the picture. */
const EDGE = 12;
const SHUTTER = 72;
const SHUTTER_BOTTOM = 24;
/** Longer lines would make the reader's eyes visibly move from side to side. */
const MAX_PANEL_WIDTH = 440;
/** The script cannot be dragged into this area. */
const SHUTTER_AREA = SHUTTER + SHUTTER_BOTTOM + EDGE;

const PACES = { min: MIN_PACE, max: MAX_PACE, step: PACE_STEP };
const FONT_SIZES = { min: MIN_FONT_SIZE, max: MAX_FONT_SIZE, step: FONT_SIZE_STEP };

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

  const [ended, setEnded] = useState(false);

  const [frameHeight, setFrameHeight] = useState(0);
  const [panelHeight, setPanelHeight] = useState(0);
  const [settingsHeight, setSettingsHeight] = useState(0);
  const travel = Math.max(0, frameHeight - EDGE - panelHeight - SHUTTER_AREA);
  const lineHeight = Math.round(settings.fontSize * 1.34);
  const textArea = readingHeight(frameHeight, lineHeight);

  // The drag handler is created once, so it reads current values from here.
  const latest = useRef({ stage, settings, travel });
  latest.current = { stage, settings, travel };
  const top = useRef(new Animated.Value(0)).current;
  const dragStart = useRef(0);

  useEffect(() => {
    top.setValue(scriptTop(settings.position, travel));
  }, [settings.position, travel, top]);

  const drag = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponderCapture: (_, move) =>
        latest.current.stage === 'ready' && Math.abs(move.dy) > 4,
      onPanResponderGrant: () => {
        const now = latest.current;
        dragStart.current = scriptTop(now.settings.position, now.travel);
        setAdjusting(false);
      },
      onPanResponderMove: (_, move) => {
        top.setValue(clampTop(dragStart.current + move.dy, latest.current.travel));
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
      if (testUri) {
        closeTest();
        return true;
      }
      if (stage === 'ready') adjusting ? setAdjusting(false) : onClose();
      if (stage === 'countdown') setStage('ready');
      return true; // Back does nothing while recording, so a take is not lost by accident.
    });
    return () => subscription.remove();
  }, [stage, adjusting, testUri, onClose]);

  function moveTo(target: number) {
    const now = latest.current;
    const end = clampTop(target, now.travel);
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
    setEnded(false);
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
      <Screen style={styles.permission}>
        <Text style={type.title}>Camera and microphone</Text>
        <Text style={[type.body, styles.permissionText]}>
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
      </Screen>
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

  const panelTop = EDGE + scriptTop(settings.position, travel);
  const status = ended ? 'End of script' : !scrolling ? 'Script paused. Tap it to continue.' : '';

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <VideoFrame maxRatio={3 / 4} onHeight={setFrameHeight}>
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

        {adjusting && (
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setAdjusting(false)}
            accessibilityLabel="Close settings"
          />
        )}

        <Animated.View
          style={[styles.overlay, { top: EDGE, transform: [{ translateY: top }] }]}
          onLayout={(event) => setPanelHeight(event.nativeEvent.layout.height)}
          pointerEvents="box-none"
        >
          <View style={styles.panel} {...drag.panHandlers}>
            <Pressable
              style={{ height: textArea }}
              onPress={() => {
                if (stage === 'recording' && !ended) setScrolling((on) => !on);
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
                moveTo(scriptTop(settings.position, travel) + step);
              }}
            >
              <ScrollingScript
                key={attempt}
                text={script.body}
                pace={settings.pace}
                fontSize={settings.fontSize}
                lineHeight={lineHeight}
                lines={visibleLines(textArea, lineHeight)}
                running={scrolling}
                onEnd={() => setEnded(true)}
              />
            </Pressable>
            {/* Always takes up space, so the script does not move when recording starts. */}
            <View style={styles.panelFooter}>
              {stage === 'ready' && (
                <>
                  <Button
                    label="Reading settings"
                    icon="sliders"
                    iconOnly
                    kind="camera"
                    style={styles.settingsButton}
                    onPress={() => setAdjusting((on) => !on)}
                  />
                  <Text style={styles.panelNote} maxFontSizeMultiplier={MAX_CONTROL_TEXT}>
                    Drag to move
                  </Text>
                </>
              )}
              {stage === 'recording' && (
                <Text
                  style={styles.panelNote}
                  maxFontSizeMultiplier={MAX_CONTROL_TEXT}
                  accessibilityLiveRegion="polite"
                >
                  {status}
                </Text>
              )}
            </View>
            {stage === 'ready' && (
              <Button
                label="Close"
                icon="x"
                iconOnly
                kind="camera"
                style={styles.close}
                onPress={onClose}
              />
            )}
          </View>
        </Animated.View>

        {message !== '' && (
          <Text style={styles.message} accessibilityLiveRegion="polite">{message}</Text>
        )}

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
          {stage === 'ready' && <View style={styles.start} />}
          {stage === 'countdown' && (
            <Text style={styles.count} allowFontScaling={false}>{count}</Text>
          )}
          {stage === 'recording' && <View style={styles.stop} />}
        </Pressable>

        {stage === 'ready' && adjusting && (
          <View
            style={[
              styles.overlay,
              { top: popoverTop(frameHeight - SHUTTER_AREA, panelTop, panelHeight, settingsHeight) },
              settingsHeight === 0 && styles.unmeasured,
            ]}
            onLayout={(event) => setSettingsHeight(event.nativeEvent.layout.height)}
            pointerEvents="box-none"
          >
            <View style={styles.settingsRow} pointerEvents="box-none">
              <View style={styles.settings}>
                <Slider
                  name="Words a minute"
                  value={settings.pace}
                  range={PACES}
                  onChange={(pace) => change({ ...settings, pace })}
                />
                <Slider
                  name="Text size"
                  value={settings.fontSize}
                  range={FONT_SIZES}
                  onChange={(fontSize) => change({ ...settings, fontSize })}
                />
              </View>
            </View>
          </View>
        )}
      </VideoFrame>

      <View style={styles.bar}>
        {stage === 'ready' && (
          <>
            <Button
              label="Test"
              kind="camera"
              style={styles.barStart}
              disabled={!cameraReady}
              onPress={() => start(true)}
            />
            <Text style={styles.barNote} maxFontSizeMultiplier={MAX_CONTROL_TEXT}>
              Takes {length}
            </Text>
          </>
        )}
        {stage === 'countdown' && (
          <>
            <Button
              label="Cancel"
              kind="camera"
              style={styles.barStart}
              onPress={() => setStage('ready')}
            />
            {testing && (
              <Text style={styles.barNote} maxFontSizeMultiplier={MAX_CONTROL_TEXT}>
                {TEST_SECONDS}-second test
              </Text>
            )}
          </>
        )}
        {stage === 'recording' && (
          <>
            <View style={styles.clock}>
              <View style={styles.live} />
              <Text style={styles.time} maxFontSizeMultiplier={MAX_CONTROL_TEXT}>
                {formatTime(seconds)}
                {testing && ` of ${formatTime(TEST_SECONDS)}`}
              </Text>
            </View>
            <View style={styles.pace}>
              <Button
                label="Slower"
                icon="minus"
                iconOnly
                kind="camera"
                onPress={() => change({ ...settings, pace: changePace(settings.pace, -1) })}
              />
              <Text
                style={[styles.time, styles.paceValue]}
                maxFontSizeMultiplier={MAX_CONTROL_TEXT}
                accessibilityLabel={`${settings.pace} words a minute`}
              >
                {settings.pace}
              </Text>
              <Button
                label="Faster"
                icon="plus"
                iconOnly
                kind="camera"
                onPress={() => change({ ...settings, pace: changePace(settings.pace, 1) })}
              />
            </View>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingTop: space.top - 8, backgroundColor: colors.stage },
  permission: { justifyContent: 'center', gap: 12, paddingBottom: space.bottom },
  permissionText: { marginBottom: 12, color: colors.muted },
  overlay: { position: 'absolute', left: EDGE, right: EDGE, alignItems: 'center' },
  panel: {
    width: '100%',
    maxWidth: MAX_PANEL_WIDTH,
    paddingTop: 16,
    paddingLeft: 18,
    paddingRight: 48,
    borderRadius: radius.panel,
    backgroundColor: colors.panel,
  },
  panelFooter: {
    minHeight: 48,
    marginRight: -30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  panelNote: {
    flexShrink: 1,
    color: 'rgba(255,255,255,0.72)',
    fontSize: 14,
    fontFamily: fonts.regular,
  },
  settingsButton: { marginLeft: -14, transform: [{ rotate: '90deg' }] },
  close: { position: 'absolute', top: 2, right: 0 },
  message: {
    position: 'absolute',
    left: EDGE,
    right: EDGE,
    bottom: SHUTTER_AREA,
    padding: 12,
    borderRadius: radius.button,
    overflow: 'hidden',
    color: colors.white,
    backgroundColor: colors.panel,
    fontSize: 15,
    fontFamily: fonts.regular,
    textAlign: 'center',
  },
  settingsRow: { width: '100%', maxWidth: MAX_PANEL_WIDTH, paddingHorizontal: 8 },
  settings: {
    width: 260,
    maxWidth: '100%',
    paddingTop: 14,
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 4,
    borderRadius: 16,
    backgroundColor: colors.popover,
  },
  unmeasured: { opacity: 0 },
  shutter: {
    position: 'absolute',
    bottom: SHUTTER_BOTTOM,
    alignSelf: 'center',
    width: SHUTTER,
    height: SHUTTER,
    borderRadius: SHUTTER / 2,
    borderWidth: 3.5,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(14,22,19,0.45)',
  },
  faded: { opacity: 0.4 },
  start: { width: 57, height: 57, borderRadius: 29, backgroundColor: colors.white },
  stop: { width: 24, height: 24, borderRadius: 6, backgroundColor: colors.record },
  count: { color: colors.white, fontSize: 28, fontFamily: fonts.bold },
  bar: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    minHeight: 56 + space.bottom,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingTop: 4,
    paddingHorizontal: 24,
    paddingBottom: space.bottom,
  },
  barStart: { marginLeft: -12 },
  barNote: { flexShrink: 1, color: colors.onDarkMuted, fontSize: 15, fontFamily: fonts.regular },
  clock: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  live: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.record },
  time: {
    color: colors.white,
    fontSize: 17,
    fontVariant: ['tabular-nums'],
    fontFamily: fonts.semiBold,
  },
  pace: { flexDirection: 'row', alignItems: 'center', marginRight: -14 },
  paceValue: { minWidth: 36, textAlign: 'center' },
});
