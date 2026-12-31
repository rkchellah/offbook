import { DMSans_400Regular } from '@expo-google-fonts/dm-sans/400Regular';
import { DMSans_600SemiBold } from '@expo-google-fonts/dm-sans/600SemiBold';
import { DMSans_700Bold } from '@expo-google-fonts/dm-sans/700Bold';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { RecordScreen, type Take } from './src/features/recording/RecordScreen';
import { ReviewScreen } from './src/features/recording/ReviewScreen';
import { ScriptEditor } from './src/features/scripts/ScriptEditor';
import { ScriptsScreen } from './src/features/scripts/ScriptsScreen';
import type { Script } from './src/features/scripts/scriptStore';

type Screen =
  | { name: 'scripts' }
  | { name: 'editor'; script: Script | null }
  | { name: 'record'; script: Script; from: 'scripts' | 'editor' }
  | { name: 'review'; script: Script; from: 'scripts' | 'editor'; take: Take };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'scripts' });
  const [fontsLoaded, fontError] = useFonts({
    DMSans_400Regular,
    DMSans_600SemiBold,
    DMSans_700Bold,
  });
  const showScripts = () => setScreen({ name: 'scripts' });

  // If the fonts fail to load, carry on with the phone's own font.
  if (!fontsLoaded && !fontError) return null;

  switch (screen.name) {
    case 'scripts':
      return (
        <>
          <StatusBar style="dark" />
          <ScriptsScreen
            onNew={() => setScreen({ name: 'editor', script: null })}
            onOpen={(script) => setScreen({ name: 'editor', script })}
            onRecord={(script) => setScreen({ name: 'record', script, from: 'scripts' })}
          />
        </>
      );
    case 'editor':
      return (
        <>
          <StatusBar style="dark" />
          <ScriptEditor
            script={screen.script}
            onClose={showScripts}
            onRecord={(script) => setScreen({ name: 'record', script, from: 'editor' })}
          />
        </>
      );
    case 'record':
      return (
        <RecordScreen
          script={screen.script}
          onClose={() =>
            screen.from === 'scripts'
              ? showScripts()
              : setScreen({ name: 'editor', script: screen.script })
          }
          onTake={(take) => setScreen({ ...screen, name: 'review', take })}
        />
      );
    case 'review':
      return (
        <ReviewScreen
          title={screen.script.title}
          take={screen.take}
          onRetake={() => setScreen({ name: 'record', script: screen.script, from: screen.from })}
          onDone={showScripts}
        />
      );
  }
}
