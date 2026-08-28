import { useEffect } from 'react';
import { EnvironmentProvider } from './context/EnvironmentContext';
import { AudioProvider, useAudio } from './context/AudioContext';
import { ExpeditionAct } from './components/landing/ExpeditionAct';
import { AudioController } from './components/audio/AudioController';

function AppShell() {
  const { toggleMute } = useAudio();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'm' || e.key === 'M') toggleMute();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggleMute]);

  return (
    <>
      <ExpeditionAct />
      <AudioController />
    </>
  );
}

export default function App() {
  return (
    <EnvironmentProvider>
      <AudioProvider>
        <AppShell />
      </AudioProvider>
    </EnvironmentProvider>
  );
}
