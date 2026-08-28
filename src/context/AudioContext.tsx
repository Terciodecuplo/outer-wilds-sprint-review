import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { audioConfig } from '../config/audio';
import { useEnvironment } from './EnvironmentContext';

type AudioState = {
  volume: number; // 0-1, master volume set by the user
  muted: boolean;
  available: boolean; // false if the track failed to load
  playing: boolean;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  start: () => void;
};

const AudioStateContext = createContext<AudioState | null>(null);

function readStoredNumber(key: string, fallback: number): number {
  const raw = localStorage.getItem(key);
  if (raw === null) return fallback;
  const n = Number(raw);
  return Number.isFinite(n) ? n : fallback;
}

function readStoredBool(key: string, fallback: boolean): boolean {
  const raw = localStorage.getItem(key);
  if (raw === null) return fallback;
  return raw === 'true';
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const { musicAtmosphere } = useEnvironment();

  const [volume, setVolumeState] = useState(() =>
    readStoredNumber(audioConfig.storageKeys.volume, audioConfig.defaultVolume),
  );
  const [muted, setMuted] = useState(() => readStoredBool(audioConfig.storageKeys.muted, false));
  const [available, setAvailable] = useState(true);
  const [playing, setPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const prevVolumeRef = useRef(volume || 0.25);
  const hasErroredRef = useRef(false);

  // Create the audio element + Web Audio graph once.
  useEffect(() => {
    const audio = new Audio(audioConfig.backgroundTrack);
    audio.loop = true;
    audio.preload = 'auto';
    audioRef.current = audio;

    const onError = () => {
      if (hasErroredRef.current) return;
      hasErroredRef.current = true;
      setAvailable(false);
    };
    audio.addEventListener('error', onError);

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaElementSource(audio);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 20000;
      const gain = ctx.createGain();
      gain.gain.value = 0;

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      ctxRef.current = ctx;
      gainRef.current = gain;
      filterRef.current = filter;
    } catch {
      // Web Audio graph is optional polish; fall back to the plain element volume.
    }

    const tryPlay = () => {
      audio.play().then(() => setPlaying(true)).catch(() => {
        // Autoplay was blocked; wait for a user gesture instead of retrying in a loop.
      });
    };
    tryPlay();

    const onFirstInteraction = () => {
      if (ctxRef.current?.state === 'suspended') ctxRef.current.resume().catch(() => {});
      if (!playingRef.current) tryPlay();
    };
    window.addEventListener('pointerdown', onFirstInteraction, { once: true });
    window.addEventListener('keydown', onFirstInteraction, { once: true });

    return () => {
      audio.removeEventListener('error', onError);
      window.removeEventListener('pointerdown', onFirstInteraction);
      window.removeEventListener('keydown', onFirstInteraction);
      audio.pause();
      ctxRef.current?.close().catch(() => {});
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const playingRef = useRef(playing);
  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  // Smoothly ramp the effective gain whenever master volume, mute, or the
  // scroll-driven atmosphere multiplier changes.
  useEffect(() => {
    const effective = muted ? 0 : volume * musicAtmosphere;
    const audio = audioRef.current;
    const gain = gainRef.current;
    const ctx = ctxRef.current;

    if (gain && ctx) {
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(effective, now, 0.25);
      if (audio) audio.volume = 1;
    } else if (audio) {
      audio.volume = effective;
    }

    const filter = filterRef.current;
    if (filter && ctxRef.current) {
      // Deep space feels a little duller/farther away.
      const targetFreq = 900 + musicAtmosphere * 19100;
      filter.frequency.setTargetAtTime(targetFreq, ctxRef.current.currentTime, 0.4);
    }
  }, [volume, muted, musicAtmosphere]);

  useEffect(() => {
    localStorage.setItem(audioConfig.storageKeys.volume, String(volume));
  }, [volume]);

  useEffect(() => {
    localStorage.setItem(audioConfig.storageKeys.muted, String(muted));
  }, [muted]);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.min(1, Math.max(0, v));
    setVolumeState(clamped);
    if (clamped > 0) {
      prevVolumeRef.current = clamped;
      setMuted(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      if (!m) {
        prevVolumeRef.current = volume || prevVolumeRef.current;
        return true;
      }
      setVolumeState(prevVolumeRef.current);
      return false;
    });
  }, [volume]);

  const start = useCallback(() => {
    if (ctxRef.current?.state === 'suspended') ctxRef.current.resume().catch(() => {});
    audioRef.current?.play().then(() => setPlaying(true)).catch(() => {});
  }, []);

  return (
    <AudioStateContext.Provider value={{ volume, muted, available, playing, setVolume, toggleMute, start }}>
      {children}
    </AudioStateContext.Provider>
  );
}

export function useAudio(): AudioState {
  const ctx = useContext(AudioStateContext);
  if (!ctx) throw new Error('useAudio must be used within AudioProvider');
  return ctx;
}
