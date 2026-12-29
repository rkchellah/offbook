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
  | { name: 'record'; script: Script }
  | { name: 'review'; script: Script; take: Take };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'scripts' });
  const showScripts = () => setScreen({ name: 'scripts' });

  switch (screen.name) {
    case 'scripts':
      return (
        <>
          <StatusBar style="dark" />
          <ScriptsScreen
            onNew={() => setScreen({ name: 'editor', script: null })}
            onOpen={(script) => setScreen({ name: 'editor', script })}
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
            onRecord={(script) => setScreen({ name: 'record', script })}
          />
        </>
      );
    case 'record':
      return (
        <RecordScreen
          script={screen.script}
          onClose={() => setScreen({ name: 'editor', script: screen.script })}
          onTake={(take) => setScreen({ name: 'review', script: screen.script, take })}
        />
      );
    case 'review':
      return (
        <ReviewScreen
          title={screen.script.title}
          take={screen.take}
          onRetake={() => setScreen({ name: 'record', script: screen.script })}
          onDone={showScripts}
        />
      );
  }
}
