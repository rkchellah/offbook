import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { colors, MAX_CONTENT_WIDTH, space } from '../../theme';
import { VideoFrame } from './VideoFrame';

type Props = { video: ReactNode; details: ReactNode; actions: ReactNode };

/** The whole video in a rounded frame, with its details and two buttons below. */
export function PlaybackLayout({ video, details, actions }: Props) {
  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      {/* Takes are 9:16, so a frame no wider than that shows all of the picture. */}
      <VideoFrame maxRatio={9 / 16}>{video}</VideoFrame>
      <View style={styles.drawer}>
        {/* Scrolls only when large text or a long message would push the video off the screen. */}
        <ScrollView style={styles.details} contentContainerStyle={styles.detailsContent}>
          {details}
        </ScrollView>
        <View style={styles.actions}>{actions}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingTop: space.top - 8, backgroundColor: colors.stage },
  drawer: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    maxHeight: '55%',
    alignSelf: 'center',
    gap: 16,
    paddingTop: 18,
    paddingHorizontal: space.page,
    paddingBottom: space.bottom + 8,
  },
  details: { flexGrow: 0, flexShrink: 1 },
  detailsContent: { gap: 4 },
  actions: { flexDirection: 'row', gap: 12 },
});
